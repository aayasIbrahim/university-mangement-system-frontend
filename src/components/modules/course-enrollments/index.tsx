"use client";

import { Plus, Search } from "lucide-react";
import { useEffect, useState } from "react";
import type { CourseEnrollment, Section } from "@/types";
import {
  parsePageParam,
  useDropEnrolledCourse,
  useEnrollInCourse,
  useGetAllBatches,
  useGetAllCourses,
  useGetAllSections,
  useGetAllSemesters,
  useGetBatchStudents,
  useGetMyCourses,
  useGetMyEnrollments,
  useUpdateEnrollmentMarks,
  useUrlState,
} from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import type {
  EnrollInCoursePayload,
  UpdateEnrollmentMarksPayload,
} from "@/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { EnrollCourseForm, UpdateEnrollmentMarksForm } from "@/components/forms/course-enrollments/enroll-course-form";
import type { EnrollmentStudentOption } from "@/components/forms/course-enrollments/enroll-course-form";
import TablePagination from "@/components/ui/table-pagination";
import { EnrollmentTable } from "./enrollment-table";

type CourseEnrollmentsMode =
  | "superadmin"
  | "departmentAdmin"
  | "instructor"
  | "student";

interface CourseEnrollmentsModuleProps {
  mode: CourseEnrollmentsMode;
}

const permissionsByMode = {
  superadmin: {
    canEnroll: true,
    canUpdateMarks: true,
    canDrop: true,
    canSelectStudent: true,
  },
  departmentAdmin: {
    canEnroll: true,
    canUpdateMarks: true,
    canDrop: true,
    canSelectStudent: true,
  },
  instructor: {
    canEnroll: false,
    canUpdateMarks: true,
    canDrop: false,
    canSelectStudent: false,
  },
  student: {
    canEnroll: true,
    canUpdateMarks: false,
    canDrop: true,
    canSelectStudent: false,
  },
} satisfies Record<
  CourseEnrollmentsMode,
  {
    canEnroll: boolean;
    canUpdateMarks: boolean;
    canDrop: boolean;
    canSelectStudent: boolean;
  }
>;

const workspaceLabels: Record<CourseEnrollmentsMode, string> = {
  superadmin: "Super admin workspace",
  departmentAdmin: "Department admin workspace",
  instructor: "Instructor workspace",
  student: "Student workspace",
};

const descriptions: Record<CourseEnrollmentsMode, string> = {
  superadmin: "Manage course enrollment records and assessment marks.",
  departmentAdmin: "Manage your department's course enrollments and marks.",
  instructor: "Review your course enrollments and update assessment marks.",
  student: "Enroll in an available section and review your course records.",
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const getString = (value: unknown) =>
  typeof value === "string" ? value : undefined;

function getStudentRows(value: unknown): EnrollmentStudentOption[] {
  let rows: unknown[] = [];
  if (Array.isArray(value)) {
    rows = value;
  } else if (isRecord(value)) {
    if (Array.isArray(value.data)) rows = value.data;
    else if (Array.isArray(value.students)) rows = value.students;
  }

  return rows.flatMap((item) => {
    if (!isRecord(item) || typeof item.id !== "string") return [];
    if (typeof item.status === "string" && item.status !== "ACTIVE") return [];

    const user = isRecord(item.user) ? item.user : {};
    const name = [
      getString(user.firstName),
      getString(user.lastName),
    ]
      .filter(Boolean)
      .join(" ");
    const studentIdNo = getString(item.studentIdNo);
    return [
      {
        id: item.id,
        name: name || studentIdNo || item.id,
        ...(studentIdNo ? { studentIdNo } : {}),
        ...(getString(user.email) ? { email: getString(user.email) } : {}),
      },
    ];
  });
}

const ENROLLMENTS_URL_DEFAULTS = { page: "1", search: "" };

export default function CourseEnrollmentsModule({
  mode,
}: CourseEnrollmentsModuleProps) {
  const permissions = permissionsByMode[mode];
  const isStudent = mode === "student";
  const [urlState, setUrlState] = useUrlState(ENROLLMENTS_URL_DEFAULTS);
  const page = parsePageParam(urlState.page);
  const searchTerm = urlState.search;
  const [isEnrollOpen, setIsEnrollOpen] = useState(false);
  const [selectedBatchId, setSelectedBatchId] = useState("");
  const [editingEnrollment, setEditingEnrollment] =
    useState<CourseEnrollment | null>(null);
  const [searchInput, setSearchInput] = useState(searchTerm);

  useEffect(() => {
    setSearchInput(searchTerm);
  }, [searchTerm]);

  const {
    data: myEnrollmentsResponse,
    isPending: areEnrollmentsPending,
    isError: areEnrollmentsError,
    error: enrollmentsError,
    refetch: refetchMyEnrollments,
  } = useGetMyEnrollments(mode !== "student", { page: 1, limit: 100 });
  const {
    data: myCoursesResponse,
    isPending: areMyCoursesPending,
    isError: areMyCoursesError,
    error: myCoursesError,
    refetch: refetchMyCourses,
  } = useGetMyCourses(isStudent, {
    page,
    limit: 10,
    ...(searchTerm ? { searchTerm } : {}),
  });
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
    data: semestersResponse,
    isError: areSemestersError,
    error: semestersError,
  } = useGetAllSemesters({ page: 1, limit: 100 });
  const {
    data: batchesResponse,
    isError: areBatchesError,
    error: batchesError,
  } = useGetAllBatches(
    { page: 1, limit: 100 },
    permissions.canSelectStudent,
  );
  const {
    data: batchStudentsResponse,
    isPending: areBatchStudentsPending,
    isError: areBatchStudentsError,
    error: batchStudentsError,
  } = useGetBatchStudents(selectedBatchId, permissions.canSelectStudent);

  const enrollCourse = useEnrollInCourse();
  const updateMarks = useUpdateEnrollmentMarks();
  const dropCourse = useDropEnrolledCourse();

  const enrollments = isStudent
    ? (myCoursesResponse?.data ?? [])
    : (myEnrollmentsResponse?.data ?? []);
  const isEnrollmentsPending = isStudent
    ? areMyCoursesPending
    : areEnrollmentsPending;
  const isEnrollmentsError = isStudent
    ? areMyCoursesError
    : areEnrollmentsError;
  const enrollmentsErrorMessage = isEnrollmentsError
    ? getApiErrorMessage(
        isStudent ? myCoursesError : enrollmentsError,
        "Unable to load course enrollments.",
      )
    : undefined;
  const refetchEnrollments = isStudent
    ? refetchMyCourses
    : refetchMyEnrollments;
  const sections = sectionsResponse?.data ?? [];
  const batches = batchesResponse?.data ?? [];
  const students = getStudentRows(batchStudentsResponse?.data);
  const courses = new Map(
    (coursesResponse?.data ?? []).map((course) => [
      course.id,
      `${course.code} — ${course.title}`,
    ]),
  );
  const semesters = new Map(
    (semestersResponse?.data ?? []).map((semester) => [
      semester.id,
      semester.name,
    ]),
  );
  const sectionLabels = new Map(
    sections.map((section: Section) => [
      section.id,
      `${section.sectionName} · ${courses.get(section.courseId) ?? section.courseId} · ${semesters.get(section.semesterId) ?? section.semesterId}`,
    ]),
  );
  const batchOptions = batches.map((batch) => ({
    id: batch.id,
    name: `${batch.name}${batch.code ? ` (${batch.code})` : ""}`,
  }));
  const batchStudentsErrorMessage = areBatchStudentsError
    ? getApiErrorMessage(batchStudentsError, "Unable to load batch students.")
    : areBatchesError
      ? getApiErrorMessage(batchesError, "Unable to load batches.")
      : undefined;
  const totalPages = Math.max(myCoursesResponse?.meta.totalPages ?? 1, 1);

  useEffect(() => {
    if (isStudent && !areMyCoursesPending && page > totalPages) {
      setUrlState({ page: totalPages });
    }
  }, [areMyCoursesPending, isStudent, page, setUrlState, totalPages]);

  const handleEnroll = async (payload: EnrollInCoursePayload) => {
    await enrollCourse.mutateAsync(payload);
    toast.add({
      title: "Enrollment created",
      description: "The student has been enrolled in the selected section.",
      type: "success",
    });
    setIsEnrollOpen(false);
    setSelectedBatchId("");
  };

  const handleUpdateMarks = async (
    enrollmentId: string,
    payload: UpdateEnrollmentMarksPayload,
  ) => {
    await updateMarks.mutateAsync({ enrollmentId, payload });
    toast.add({
      title: "Marks updated",
      description: "The enrollment grade has been recalculated.",
      type: "success",
    });
    setEditingEnrollment(null);
  };

  const handleDrop = async (enrollment: CourseEnrollment) => {
    const courseName =
      enrollment.course?.title ?? enrollment.course?.code ?? "this course";
    if (
      !window.confirm(
        `Drop ${courseName}? This may be blocked if a grade has already been allocated.`,
      )
    ) {
      return;
    }

    try {
      await dropCourse.mutateAsync(enrollment.id);
      toast.add({
        title: "Enrollment dropped",
        description: `${courseName} has been dropped.`,
        type: "success",
      });
    } catch (requestError) {
      toast.add({
        title: "Unable to drop enrollment",
        description: getApiErrorMessage(requestError, "Please try again."),
        type: "error",
      });
    }
  };

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#176b5b]">
            {workspaceLabels[mode]}
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Course Enrollments
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            {descriptions[mode]}
          </p>
        </div>
        {permissions.canEnroll && (
          <Button
            type="button"
            onClick={() => setIsEnrollOpen(true)}
            className="h-10 gap-2 rounded-xl bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
          >
            <Plus aria-hidden="true" className="size-4" />
            Enroll in section
          </Button>
        )}
      </header>

      {isStudent && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setUrlState({ page: null, search: searchInput.trim() });
          }}
          className="flex max-w-lg gap-2"
        >
          <Input
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search courses by name or code"
            aria-label="Search courses by name or code"
          />
          <Button type="submit" variant="outline" aria-label="Search courses">
            <Search aria-hidden="true" className="size-4" />
          </Button>
        </form>
      )}

      <EnrollmentTable
        enrollments={enrollments}
        isPending={isEnrollmentsPending}
        errorMessage={enrollmentsErrorMessage}
        onRetry={() => void refetchEnrollments()}
        isDropPending={dropCourse.isPending}
        canUpdateMarks={permissions.canUpdateMarks}
        canDrop={permissions.canDrop}
        onUpdateMarks={setEditingEnrollment}
        onDrop={(enrollment) => void handleDrop(enrollment)}
      />

      {isStudent && (
        <div className="flex flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {myCoursesResponse?.meta.total ?? enrollments.length} courses ·
            {" "}Page {myCoursesResponse?.meta.page ?? page} of {totalPages}
          </p>
          <TablePagination
            totalPages={totalPages}
            page={page}
            handlePageChange={(nextPage) =>
              setUrlState({
                page: typeof nextPage === "function" ? nextPage(page) : nextPage,
              })
            }
          />
        </div>
      )}

      {isEnrollOpen && (
        <EnrollCourseForm
          sections={sections}
          sectionLabels={sectionLabels}
          canSelectStudent={permissions.canSelectStudent}
          batchOptions={batchOptions}
          selectedBatchId={selectedBatchId}
          students={students}
          studentsPending={areBatchStudentsPending}
          studentsErrorMessage={batchStudentsErrorMessage}
          isPending={enrollCourse.isPending}
          onOpenChange={(open) => {
            if (!open) {
              setIsEnrollOpen(false);
              setSelectedBatchId("");
            }
          }}
          onBatchChange={setSelectedBatchId}
          onSubmit={handleEnroll}
        />
      )}

      {editingEnrollment && (
        <UpdateEnrollmentMarksForm
          key={editingEnrollment.id}
          enrollment={editingEnrollment}
          isPending={updateMarks.isPending}
          onOpenChange={(open) => {
            if (!open) setEditingEnrollment(null);
          }}
          onSubmit={handleUpdateMarks}
        />
      )}

      {(areSectionsError ||
        areCoursesError ||
        areSemestersError ||
        (permissions.canSelectStudent && areBatchesError)) && (
        <p role="alert" className="text-sm text-red-700">
          {[
            areSectionsError
              ? getApiErrorMessage(sectionsError, "Unable to load sections.")
              : "",
            areCoursesError
              ? getApiErrorMessage(coursesError, "Unable to load courses.")
              : "",
            areSemestersError
              ? getApiErrorMessage(semestersError, "Unable to load semesters.")
              : "",
            permissions.canSelectStudent && areBatchesError
              ? getApiErrorMessage(batchesError, "Unable to load batches.")
              : "",
          ]
            .filter(Boolean)
            .join(" ")}
        </p>
      )}
    </section>
  );
}
