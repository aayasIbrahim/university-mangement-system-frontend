"use client";

import { Plus, Search } from "lucide-react";
import { useEffect, useState } from "react";
import type { Course, Exam, ExamListQuery, ExamMark, Section } from "@/types";
import { ExamStatus, ExamType } from "@/types";
import {
  parsePageParam,
  useCreateExam,
  useDeleteExam,
  useGetAllCourses,
  useGetAllExams,
  useGetAllSections,
  useGetExamMarks,
  useGetMe,
  useGetMyEnrollments,
  useGetSingleExam,
  useSubmitExamMarks,
  useUpdateExam,
  useUrlState,
} from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import { ErrorState } from "@/components/states/error-state";
import { DetailsSkeleton } from "@/components/ui/details-skeleton";
import type {
  CreateExamPayload,
  SubmitExamMarksPayload,
  UpdateExamPayload,
} from "@/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SelectField } from "@/components/ui/select-field";
import { toast } from "@/components/ui/toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ExamForm } from "@/components/forms/exams/exam-form";
import { SubmitExamMarksForm } from "@/components/forms/exams/submit-exam-marks-form";
import { ExamTable } from "./exam-table";

type ExamsModuleMode =
  | "superadmin"
  | "registrar"
  | "departmentAdmin"
  | "instructor"
  | "student";

interface ExamsModuleProps {
  mode: ExamsModuleMode;
}

const permissionsByMode = {
  superadmin: {
    canCreate: true,
    canEdit: true,
    canDelete: true,
    canSubmitMarks: true,
  },
  registrar: {
    canCreate: true,
    canEdit: true,
    canDelete: true,
    canSubmitMarks: false,
  },
  departmentAdmin: {
    canCreate: true,
    canEdit: true,
    canDelete: false,
    canSubmitMarks: true,
  },
  instructor: {
    canCreate: false,
    canEdit: true,
    canDelete: true,
    canSubmitMarks: true,
  },
  student: {
    canCreate: false,
    canEdit: false,
    canDelete: false,
    canSubmitMarks: false,
  },
} satisfies Record<
  ExamsModuleMode,
  {
    canCreate: boolean;
    canEdit: boolean;
    canDelete: boolean;
    canSubmitMarks: boolean;
  }
>;

const workspaceLabels: Record<ExamsModuleMode, string> = {
  superadmin: "Super admin workspace",
  registrar: "Registrar workspace",
  departmentAdmin: "Department admin workspace",
  instructor: "Instructor workspace",
  student: "Student workspace",
};

const descriptions: Record<ExamsModuleMode, string> = {
  superadmin: "Schedule exams, manage marks, and review academic results.",
  registrar: "Schedule examinations and review academic results.",
  departmentAdmin: "Manage department examinations and student marks.",
  instructor: "Review assigned exams and enter marks for enrolled students.",
  student: "Review your exam schedules and results.",
};

const formatExamDate = (date: string) =>
  new Date(date).toLocaleDateString();

const EXAMS_URL_DEFAULTS = {
  page: "1",
  search: "",
  type: "",
  status: "",
};

const isExamType = (value: string): value is ExamType =>
  (Object.values(ExamType) as string[]).includes(value);

const isExamStatus = (value: string): value is ExamStatus =>
  (Object.values(ExamStatus) as string[]).includes(value);

export default function ExamsModule({ mode }: ExamsModuleProps) {
  const permissions = permissionsByMode[mode];
  const [urlState, setUrlState] = useUrlState(EXAMS_URL_DEFAULTS);
  const page = parsePageParam(urlState.page);
  const searchTerm = urlState.search;
  const typeFilter = isExamType(urlState.type) ? urlState.type : "";
  const statusFilter = isExamStatus(urlState.status) ? urlState.status : "";
  const [searchInput, setSearchInput] = useState(searchTerm);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingExam, setEditingExam] = useState<Exam | null>(null);
  const [viewingExamId, setViewingExamId] = useState<string | null>(null);
  const [markingExam, setMarkingExam] = useState<Exam | null>(null);

  useEffect(() => {
    setSearchInput(searchTerm);
  }, [searchTerm]);

  const query: ExamListQuery = {
    page,
    limit: 20,
    ...(searchTerm ? { searchTerm } : {}),
    ...(typeFilter ? { type: typeFilter } : {}),
    ...(statusFilter ? { status: statusFilter } : {}),
  };
  const {
    data: examsResponse,
    isPending,
    isError,
    error,
    refetch,
  } = useGetAllExams(query);
  const {
    data: sectionsResponse,
    isError: areSectionsError,
    error: sectionsError,
  } = useGetAllSections({ page: 1, limit: 100 });
  const {
    data: coursesResponse,
    isError: areCoursesError,
    error: coursesError,
  } = useGetAllCourses({ page: 1, limit: 100 });
  const {
    data: userResponse,
  } = useGetMe();
  const {
    data: enrollmentsResponse,
    isPending: areEnrollmentsPending,
    isError: areEnrollmentsError,
    error: enrollmentsError,
  } = useGetMyEnrollments(permissions.canSubmitMarks);
  const {
    data: examDetailsResponse,
    isPending: areDetailsPending,
    isError: areDetailsError,
    error: detailsError,
    refetch: refetchDetails,
  } = useGetSingleExam(viewingExamId ?? "");
  const {
    data: detailsMarksResponse,
    isPending: areDetailsMarksPending,
    isError: areDetailsMarksError,
    error: detailsMarksError,
    refetch: refetchDetailsMarks,
  } = useGetExamMarks(viewingExamId ?? "");
  const {
    data: markingMarksResponse,
    isPending: areMarkingMarksPending,
    isError: areMarkingMarksError,
    error: markingMarksError,
  } = useGetExamMarks(markingExam?.id ?? "");

  const createExam = useCreateExam();
  const updateExam = useUpdateExam();
  const deleteExam = useDeleteExam();
  const submitExamMarks = useSubmitExamMarks();

  const exams = examsResponse?.data ?? [];
  const sections = sectionsResponse?.data ?? [];
  const courses = coursesResponse?.data ?? [];
  const enrollments = enrollmentsResponse?.data ?? [];
  const examDetails = examDetailsResponse?.data;
  const currentUserId = userResponse?.data?.id;
  const totalPages = Math.max(examsResponse?.meta.totalPages ?? 1, 1);
  const courseNames = new Map(
    courses.map((course: Course) => [
      course.id,
      `${course.code} — ${course.title}`,
    ]),
  );
  const sectionNames = new Map(
    sections.map((section: Section) => [
      section.id,
      `${courseNames.get(section.courseId) ?? section.courseId} · ${section.sectionName}`,
    ]),
  );
  const lookupErrorMessage = [
    areSectionsError
      ? getApiErrorMessage(sectionsError, "Unable to load sections.")
      : "",
    areCoursesError
      ? getApiErrorMessage(coursesError, "Unable to load courses.")
      : "",
  ]
    .filter(Boolean)
    .join(" ");
  const selectedDetailsMarks = detailsMarksResponse?.data ?? [];
  const markingExistingMarks = markingMarksResponse?.data ?? [];
  const markingLoadErrorMessage = [
    areEnrollmentsError
      ? getApiErrorMessage(enrollmentsError, "Unable to load enrolled students.")
      : "",
    areMarkingMarksError
      ? getApiErrorMessage(markingMarksError, "Unable to load existing marks.")
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  useEffect(() => {
    if (!isPending && page > totalPages) {
      setUrlState({ page: totalPages });
    }
  }, [isPending, page, setUrlState, totalPages]);

  const instructorOwnsExam = (exam: Exam) =>
    mode !== "instructor" || exam.instructor?.userId === currentUserId;
  const canEditExam = (exam: Exam) =>
    permissions.canEdit && instructorOwnsExam(exam);
  const canDeleteExam = (exam: Exam) =>
    permissions.canDelete && instructorOwnsExam(exam);
  const canSubmitExamMarks = (exam: Exam) =>
    permissions.canSubmitMarks && instructorOwnsExam(exam);

  const handleCreate = async (payload: CreateExamPayload) => {
    await createExam.mutateAsync(payload);
    toast.add({
      title: "Exam scheduled",
      description: `${payload.title} has been added.`,
      type: "success",
    });
    setIsCreateOpen(false);
  };

  const handleUpdate = async (
    examId: string,
    payload: UpdateExamPayload,
  ) => {
    await updateExam.mutateAsync({ examId, payload });
    toast.add({
      title: "Exam updated",
      description: `${payload.title ?? editingExam?.title ?? "Exam"} has been updated.`,
      type: "success",
    });
    setEditingExam(null);
  };

  const handleDelete = async (exam: Exam) => {
    if (
      !window.confirm(
        `Delete ${exam.title}? Published exams cannot be deleted.`,
      )
    ) {
      return;
    }

    try {
      await deleteExam.mutateAsync(exam.id);
      toast.add({
        title: "Exam deleted",
        description: `${exam.title} has been removed.`,
        type: "success",
      });
      if (viewingExamId === exam.id) setViewingExamId(null);
    } catch (requestError) {
      toast.add({
        title: "Unable to delete exam",
        description: getApiErrorMessage(requestError, "Please try again."),
        type: "error",
      });
    }
  };

  const handleSubmitMarks = async (
    examId: string,
    payload: SubmitExamMarksPayload,
  ) => {
    await submitExamMarks.mutateAsync({ examId, payload });
    toast.add({
      title: "Exam marks submitted",
      description: `${payload.marks.length} student mark(s) were saved.`,
      type: "success",
    });
    setMarkingExam(null);
  };

  const setSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setUrlState({ page: null, search: searchInput.trim() });
  };

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#176b5b]">
            {workspaceLabels[mode]}
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Exams & Marks
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            {descriptions[mode]}
          </p>
        </div>
        {permissions.canCreate && (
          <Button
            type="button"
            onClick={() => setIsCreateOpen(true)}
            className="h-10 gap-2 rounded-xl bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
          >
            <Plus aria-hidden="true" className="size-4" />
            Schedule exam
          </Button>
        )}
      </header>

      <div className="flex flex-col gap-3 lg:flex-row">
        <form onSubmit={setSearch} className="flex max-w-lg flex-1 gap-2">
          <Input
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search exams by title"
            aria-label="Search exams by title"
          />
          <Button type="submit" variant="outline" aria-label="Search exams">
            <Search aria-hidden="true" className="size-4" />
          </Button>
        </form>
        <SelectField
          value={typeFilter || "ALL"}
          options={[
            { value: "ALL", label: "All exam types" },
            ...Object.values(ExamType).map((type) => ({
              value: type,
              label: type.replaceAll("_", " "),
            })),
          ]}
          placeholder="All exam types"
          onValueChange={(value) => {
            setUrlState({
              page: null,
              type: value === "ALL" ? "" : value,
            });
          }}
          aria-label="Filter by exam type"
          triggerClassName="h-10 w-full lg:w-48"
        />
        <SelectField
          value={statusFilter || "ALL"}
          options={[
            { value: "ALL", label: "All statuses" },
            ...Object.values(ExamStatus).map((status) => ({
              value: status,
              label: status.replaceAll("_", " "),
            })),
          ]}
          placeholder="All statuses"
          onValueChange={(value) => {
            setUrlState({
              page: null,
              status: value === "ALL" ? "" : value,
            });
          }}
          aria-label="Filter by exam status"
          triggerClassName="h-10 w-full lg:w-44"
        />
      </div>

      <ExamTable
        exams={exams}
        isPending={isPending}
        errorMessage={
          isError
            ? getApiErrorMessage(error, "Unable to load exams.")
            : undefined
        }
        onRetry={() => void refetch()}
        isDeletePending={deleteExam.isPending}
        canEdit={canEditExam}
        canDelete={canDeleteExam}
        canSubmitMarks={canSubmitExamMarks}
        onView={(exam) => setViewingExamId(exam.id)}
        onEdit={setEditingExam}
        onDelete={(exam) => void handleDelete(exam)}
        onSubmitMarks={setMarkingExam}
      />

      <div className="flex flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <p>
          {examsResponse?.meta.total ?? exams.length} exams · Page{" "}
          {examsResponse?.meta.page ?? page} of {totalPages}
        </p>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={page <= 1 || isPending}
            onClick={() => setUrlState({ page: page - 1 })}
          >
            Previous
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={page >= totalPages || isPending}
            onClick={() => setUrlState({ page: page + 1 })}
          >
            Next
          </Button>
        </div>
      </div>

      {isCreateOpen && (
        <ExamForm
          sections={sections}
          courses={courses}
          lookupErrorMessage={lookupErrorMessage}
          isPending={createExam.isPending}
          onOpenChange={(open) => {
            if (!open) setIsCreateOpen(false);
          }}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
        />
      )}

      {editingExam && (
        <ExamForm
          key={editingExam.id}
          exam={editingExam}
          sections={sections}
          courses={courses}
          lookupErrorMessage={lookupErrorMessage}
          isPending={updateExam.isPending}
          onOpenChange={(open) => {
            if (!open) setEditingExam(null);
          }}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
        />
      )}

      {markingExam && (
        <SubmitExamMarksForm
          key={markingExam.id}
          exam={markingExam}
          enrollments={enrollments}
          existingMarks={markingExistingMarks}
          isLoading={
            areEnrollmentsPending ||
            areMarkingMarksPending ||
            (permissions.canSubmitMarks && !enrollmentsResponse)
          }
          loadErrorMessage={markingLoadErrorMessage || undefined}
          isPending={submitExamMarks.isPending}
          onOpenChange={(open) => {
            if (!open) setMarkingExam(null);
          }}
          onSubmit={handleSubmitMarks}
        />
      )}

      <Dialog
        open={Boolean(viewingExamId)}
        onOpenChange={(open) => {
          if (!open) setViewingExamId(null);
        }}
      >
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {examDetails?.title ?? "Exam details"}
            </DialogTitle>
            <DialogDescription>
              Examination schedule and available marks.
            </DialogDescription>
          </DialogHeader>
          {areDetailsPending ? (
            <DetailsSkeleton label="Loading exam details" rows={6} />
          ) : areDetailsError ? (
            <ErrorState
              compact
              title="Unable to load exam details"
              message={getApiErrorMessage(
                detailsError,
                "Unable to load exam details.",
              )}
              onRetry={() => void refetchDetails()}
            />
          ) : examDetails ? (
            <div className="space-y-6">
              <dl className="grid gap-3 text-sm sm:grid-cols-2">
                <Detail label="Type">{examDetails.type.replaceAll("_", " ")}</Detail>
                <Detail label="Status">
                  {examDetails.status.replaceAll("_", " ")}
                </Detail>
                <Detail label="Section">
                  {sectionNames.get(examDetails.sectionId) ??
                    examDetails.section?.sectionName ??
                    examDetails.sectionId}
                </Detail>
                <Detail label="Instructor">
                  {[
                    examDetails.instructor?.user?.firstName,
                    examDetails.instructor?.user?.lastName,
                  ]
                    .filter(Boolean)
                    .join(" ") || examDetails.instructorId}
                </Detail>
                <Detail label="Date">
                  {formatExamDate(examDetails.examDate)}
                </Detail>
                <Detail label="Time">
                  {examDetails.startTime}–{examDetails.endTime}
                </Detail>
                <Detail label="Room">{examDetails.roomNumber || "—"}</Detail>
                <Detail label="Maximum marks">{examDetails.totalMarks}</Detail>
                <Detail label="Weightage">{examDetails.weightage}%</Detail>
              </dl>
              <section className="space-y-2">
                <h3 className="text-sm font-semibold text-slate-900">
                  Marks
                </h3>
                {areDetailsMarksPending ? (
                  <DetailsSkeleton label="Loading exam marks" rows={2} />
                ) : areDetailsMarksError ? (
                  <ErrorState
                    compact
                    title="Unable to load exam marks"
                    message={getApiErrorMessage(
                      detailsMarksError,
                      "Unable to load exam marks.",
                    )}
                    onRetry={() => void refetchDetailsMarks()}
                  />
                ) : selectedDetailsMarks.length === 0 ? (
                  <p className="text-sm text-slate-500">
                    No marks have been submitted yet.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {selectedDetailsMarks.map((mark: ExamMark) => (
                      <div
                        key={mark.id}
                        className="flex flex-col justify-between gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm sm:flex-row"
                      >
                        <span className="text-slate-700">
                          {[
                            mark.student?.user?.firstName,
                            mark.student?.user?.lastName,
                          ]
                            .filter(Boolean)
                            .join(" ") ||
                            mark.student?.user?.email ||
                            mark.studentId}
                        </span>
                        <span className="font-medium text-slate-900">
                          {mark.isAbsent
                            ? "Absent"
                            : `${mark.obtainedMarks} / ${examDetails.totalMarks}`}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-medium text-slate-900">{children}</dd>
    </div>
  );
}
