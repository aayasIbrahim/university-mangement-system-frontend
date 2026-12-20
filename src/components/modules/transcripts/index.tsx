"use client";

import { FileText, Plus, Search } from "lucide-react";
import { useEffect, useState } from "react";
import type { Batch, Semester, Transcript, TranscriptStatus } from "@/types";
import { TranscriptStatus as TranscriptStatuses } from "@/types";
import {
  parsePageParam,
  useGenerateTranscript,
  useGetAllBatches,
  useGetAllSemesters,
  useGetAllTranscripts,
  useGetBatchStudents,
  useGetMyTranscripts,
  useGetSingleTranscript,
  usePublishTranscript,
  useUrlState,
} from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import { ErrorState } from "@/components/states/error-state";
import { DetailsSkeleton } from "@/components/ui/details-skeleton";
import {
  GenerateTranscriptZodSchema,
  type TranscriptQuery,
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
import { TranscriptTable } from "./transcript-table";

type TranscriptsModuleMode =
  | "superadmin"
  | "registrar"
  | "departmentAdmin"
  | "instructor"
  | "student";

interface TranscriptsModuleProps {
  mode: TranscriptsModuleMode;
}

interface TranscriptStudentOption {
  id: string;
  name: string;
  studentIdNo?: string;
  email?: string;
}

const permissionsByMode = {
  superadmin: { canGenerate: true, canPublish: true },
  registrar: { canGenerate: true, canPublish: true },
  departmentAdmin: { canGenerate: true, canPublish: true },
  instructor: { canGenerate: false, canPublish: false },
  student: { canGenerate: false, canPublish: false },
} satisfies Record<
  TranscriptsModuleMode,
  { canGenerate: boolean; canPublish: boolean }
>;

const workspaceLabels: Record<TranscriptsModuleMode, string> = {
  superadmin: "Super admin workspace",
  registrar: "Registrar workspace",
  departmentAdmin: "Department admin workspace",
  instructor: "Instructor workspace",
  student: "Student workspace",
};

const descriptions: Record<TranscriptsModuleMode, string> = {
  superadmin: "Generate, publish, and review student transcripts.",
  registrar: "Generate and publish official student transcripts.",
  departmentAdmin: "Manage department transcripts and academic records.",
  instructor: "Review student transcripts and academic performance.",
  student: "View your published transcript and course history.",
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const getString = (value: unknown) =>
  typeof value === "string" ? value : undefined;

function getStudentOptions(value: unknown): TranscriptStudentOption[] {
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
    const email = getString(user.email);

    return [
      {
        id: item.id,
        name: name || studentIdNo || item.id,
        ...(studentIdNo ? { studentIdNo } : {}),
        ...(email ? { email } : {}),
      },
    ];
  });
}

function formatNumber(value: number | string | null | undefined) {
  const number = Number(value);
  return Number.isFinite(number) ? number.toFixed(2) : "—";
}

function studentLabel(transcript: Transcript) {
  const name = [
    transcript.student?.user?.firstName,
    transcript.student?.user?.lastName,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    name ||
    transcript.student?.studentIdNo ||
    transcript.student?.user?.email ||
    transcript.studentId
  );
}

const TRANSCRIPTS_URL_DEFAULTS = {
  page: "1",
  search: "",
  status: "",
};

const isTranscriptStatus = (value: string): value is TranscriptStatus =>
  (Object.values(TranscriptStatuses) as string[]).includes(value);

export default function TranscriptsModule({ mode }: TranscriptsModuleProps) {
  const permissions = permissionsByMode[mode];
  const isStudent = mode === "student";
  const [urlState, setUrlState] = useUrlState(TRANSCRIPTS_URL_DEFAULTS);
  const page = parsePageParam(urlState.page);
  const searchTerm = urlState.search;
  const statusFilter = isTranscriptStatus(urlState.status)
    ? urlState.status
    : "";
  const [searchInput, setSearchInput] = useState(searchTerm);
  const [isGenerateOpen, setIsGenerateOpen] = useState(false);
  const [selectedBatchId, setSelectedBatchId] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [selectedSemesterId, setSelectedSemesterId] = useState("");
  const [viewingTranscriptId, setViewingTranscriptId] = useState<string | null>(
    null,
  );

  useEffect(() => {
    setSearchInput(searchTerm);
  }, [searchTerm]);

  const query: TranscriptQuery = {
    page,
    limit: 20,
    ...(searchTerm ? { searchTerm } : {}),
    ...(statusFilter ? { status: statusFilter } : {}),
  };
  const {
    data: allTranscriptsResponse,
    isPending: areAllTranscriptsPending,
    isError: areAllTranscriptsError,
    error: allTranscriptsError,
    refetch: refetchAllTranscripts,
  } = useGetAllTranscripts(query, !isStudent);
  const {
    data: myTranscriptsResponse,
    isPending: areMyTranscriptsPending,
    isError: areMyTranscriptsError,
    error: myTranscriptsError,
    refetch: refetchMyTranscripts,
  } = useGetMyTranscripts(query, isStudent);
  const {
    data: batchesResponse,
    isPending: areBatchesPending,
    isError: areBatchesError,
    error: batchesError,
  } = useGetAllBatches({ page: 1, limit: 100 }, permissions.canGenerate);
  const {
    data: batchStudentsResponse,
    isPending: areStudentsPending,
    isError: areStudentsError,
    error: studentsError,
  } = useGetBatchStudents(selectedBatchId, permissions.canGenerate);
  const {
    data: semestersResponse,
    isPending: areSemestersPending,
    isError: areSemestersError,
    error: semestersError,
  } = useGetAllSemesters(
    { page: 1, limit: 100 },
    permissions.canGenerate,
  );
  const {
    data: transcriptDetailsResponse,
    isPending: areDetailsPending,
    isError: areDetailsError,
    error: detailsError,
    refetch: refetchDetails,
  } = useGetSingleTranscript(viewingTranscriptId ?? "");

  const generateTranscript = useGenerateTranscript();
  const publishTranscript = usePublishTranscript();

  const transcripts = isStudent
    ? (myTranscriptsResponse?.data ?? [])
    : (allTranscriptsResponse?.data ?? []);
  const isPending = isStudent
    ? areMyTranscriptsPending
    : areAllTranscriptsPending;
  const isError = isStudent ? areMyTranscriptsError : areAllTranscriptsError;
  const transcriptError = isStudent ? myTranscriptsError : allTranscriptsError;
  const refetchTranscripts = isStudent
    ? refetchMyTranscripts
    : refetchAllTranscripts;
  const response = isStudent ? myTranscriptsResponse : allTranscriptsResponse;
  const totalPages = Math.max(response?.meta.totalPages ?? 1, 1);
  const batches = batchesResponse?.data ?? [];
  const semesters = semestersResponse?.data ?? [];
  const students = getStudentOptions(batchStudentsResponse?.data);
  const transcriptDetails = transcriptDetailsResponse?.data;
  const generateLookupError = [
    areBatchesError
      ? getApiErrorMessage(batchesError, "Unable to load batches.")
      : "",
    areSemestersError
      ? getApiErrorMessage(semestersError, "Unable to load semesters.")
      : "",
    selectedBatchId && areStudentsError
      ? getApiErrorMessage(studentsError, "Unable to load batch students.")
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  useEffect(() => {
    if (!isPending && page > totalPages) {
      setUrlState({ page: totalPages });
    }
  }, [isPending, page, setUrlState, totalPages]);

  const handleGenerate = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = GenerateTranscriptZodSchema.safeParse({
      semesterId: selectedSemesterId,
    });
    if (!parsed.success || !selectedStudentId) {
      toast.add({
        title: "Select a student and semester",
        description:
          parsed.error?.issues[0]?.message ??
          "Choose the student and semester before generating.",
        type: "error",
      });
      return;
    }

    try {
      await generateTranscript.mutateAsync({
        studentId: selectedStudentId,
        payload: parsed.data,
      });
      toast.add({
        title: "Transcript generated",
        description: "The draft transcript is ready for review.",
        type: "success",
      });
      setIsGenerateOpen(false);
      setSelectedBatchId("");
      setSelectedStudentId("");
      setSelectedSemesterId("");
      setUrlState({ page: null });
    } catch (requestError) {
      toast.add({
        title: "Unable to generate transcript",
        description: getApiErrorMessage(
          requestError,
          "Please check the student's completed enrollments and try again.",
        ),
        type: "error",
      });
    }
  };

  const handlePublish = async (transcript: Transcript) => {
    if (
      !window.confirm(
        `Publish the transcript for ${studentLabel(transcript)}?`,
      )
    ) {
      return;
    }

    try {
      await publishTranscript.mutateAsync(transcript.id);
      toast.add({
        title: "Transcript published",
        description: "The official transcript is now available.",
        type: "success",
      });
    } catch (requestError) {
      toast.add({
        title: "Unable to publish transcript",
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
          <h1 className="mt-2 flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            <FileText aria-hidden="true" className="size-7 text-[#176b5b]" />
            Transcripts
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            {descriptions[mode]}
          </p>
        </div>
        {permissions.canGenerate && (
          <Button
            type="button"
            onClick={() => setIsGenerateOpen(true)}
            className="h-10 gap-2 rounded-xl bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
          >
            <Plus aria-hidden="true" className="size-4" />
            Generate transcript
          </Button>
        )}
      </header>

      <div className="flex flex-col gap-3 sm:flex-row">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setUrlState({ page: null, search: searchInput.trim() });
          }}
          className="flex max-w-lg flex-1 gap-2"
        >
          <Input
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search by student name or ID"
            aria-label="Search transcripts by student"
          />
          <Button type="submit" variant="outline" aria-label="Search transcripts">
            <Search aria-hidden="true" className="size-4" />
          </Button>
        </form>
        <SelectField
          value={statusFilter || "ALL"}
          options={[
            { value: "ALL", label: "All statuses" },
            ...Object.values(TranscriptStatuses).map((status) => ({
              value: status,
              label: status,
            })),
          ]}
          placeholder="All statuses"
          onValueChange={(value) => {
            setUrlState({
              page: null,
              status: value === "ALL" ? "" : (value as TranscriptStatus),
            });
          }}
          aria-label="Filter transcripts by status"
          triggerClassName="h-10 w-full sm:w-44"
        />
      </div>

      <TranscriptTable
        transcripts={transcripts}
        isPending={isPending}
        errorMessage={
          isError
            ? getApiErrorMessage(transcriptError, "Unable to load transcripts.")
            : undefined
        }
        onRetry={() => void refetchTranscripts()}
        canPublish={permissions.canPublish}
        isPublishPending={publishTranscript.isPending}
        onView={(transcript) => setViewingTranscriptId(transcript.id)}
        onPublish={(transcript) => void handlePublish(transcript)}
      />

      <div className="flex flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <p>
          {response?.meta.total ?? transcripts.length} transcripts · Page{" "}
          {response?.meta.page ?? page} of {totalPages}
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

      <Dialog
        open={isGenerateOpen}
        onOpenChange={(open) => {
          setIsGenerateOpen(open);
          if (!open) {
            setSelectedBatchId("");
            setSelectedStudentId("");
            setSelectedSemesterId("");
          }
        }}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Generate transcript</DialogTitle>
            <DialogDescription>
              Generate a draft from the student’s completed course enrollments
              for the selected semester.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleGenerate} className="space-y-4">
            <label
              htmlFor="transcript-batch"
              className="block space-y-1.5 text-sm font-medium text-slate-700"
            >
              <span>Batch</span>
              <SelectField
                id="transcript-batch"
                value={selectedBatchId}
                options={batches.map((batch: Batch) => ({
                  value: batch.id,
                  label: `${batch.name}${batch.code ? ` (${batch.code})` : ""}`,
                }))}
                placeholder={
                  areBatchesPending ? "Loading batches…" : "Select a batch"
                }
                onValueChange={(value) => {
                  setSelectedBatchId(value);
                  setSelectedStudentId("");
                }}
                disabled={areBatchesPending || areBatchesError}
              />
            </label>
            <label
              htmlFor="transcript-student"
              className="block space-y-1.5 text-sm font-medium text-slate-700"
            >
              <span>Student</span>
              <SelectField
                id="transcript-student"
                value={selectedStudentId}
                options={students.map((student) => ({
                  value: student.id,
                  label: `${student.name}${
                    student.studentIdNo ? ` · ${student.studentIdNo}` : ""
                  }`,
                }))}
                placeholder={
                  !selectedBatchId
                    ? "Select a batch first"
                    : areStudentsPending
                      ? "Loading students…"
                      : "Select a student"
                }
                onValueChange={setSelectedStudentId}
                disabled={
                  !selectedBatchId || areStudentsPending || areStudentsError
                }
              />
            </label>
            {selectedBatchId &&
              !areStudentsPending &&
              !areStudentsError &&
              students.length === 0 && (
                <p className="text-sm text-slate-500">
                  No active students are available in this batch.
                </p>
              )}
            <label
              htmlFor="transcript-semester"
              className="block space-y-1.5 text-sm font-medium text-slate-700"
            >
              <span>Semester</span>
              <SelectField
                id="transcript-semester"
                value={selectedSemesterId}
                options={semesters.map((semester: Semester) => ({
                  value: semester.id,
                  label: `${semester.name}${
                    semester.code ? ` (${semester.code})` : ""
                  }`,
                }))}
                placeholder={
                  areSemestersPending
                    ? "Loading semesters…"
                    : "Select a semester"
                }
                onValueChange={setSelectedSemesterId}
                disabled={areSemestersPending || areSemestersError}
              />
            </label>
            {generateLookupError && (
              <p role="alert" className="text-sm text-red-700">
                {generateLookupError}
              </p>
            )}
            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={
                  generateTranscript.isPending ||
                  areBatchesPending ||
                  areSemestersPending ||
                  areStudentsPending ||
                  !selectedBatchId ||
                  !selectedStudentId ||
                  !selectedSemesterId
                }
                className="h-9 rounded-lg bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
              >
                {generateTranscript.isPending
                  ? "Generating…"
                  : "Generate draft"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(viewingTranscriptId)}
        onOpenChange={(open) => {
          if (!open) setViewingTranscriptId(null);
        }}
      >
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {transcriptDetails
                ? `${studentLabel(transcriptDetails)}’s transcript`
                : "Transcript details"}
            </DialogTitle>
            <DialogDescription>
              Academic results and credit summary for this semester.
            </DialogDescription>
          </DialogHeader>
          {areDetailsPending ? (
            <DetailsSkeleton label="Loading transcript details" rows={6} />
          ) : areDetailsError ? (
            <ErrorState
              compact
              title="Unable to load transcript"
              message={getApiErrorMessage(
                detailsError,
                "Unable to load transcript.",
              )}
              onRetry={() => void refetchDetails()}
            />
          ) : transcriptDetails ? (
            <div className="space-y-5">
              <dl className="grid gap-3 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-3">
                <Detail label="Semester">
                  {transcriptDetails.semester?.name ??
                    transcriptDetails.semesterId}
                </Detail>
                <Detail label="Status">{transcriptDetails.status}</Detail>
                <Detail label="Student ID">
                  {transcriptDetails.student?.studentIdNo ??
                    transcriptDetails.studentId}
                </Detail>
                <Detail label="SGPA">
                  {formatNumber(transcriptDetails.sgpa)}
                </Detail>
                <Detail label="CGPA">
                  {formatNumber(transcriptDetails.cgpa)}
                </Detail>
                <Detail label="Credits earned">
                  {transcriptDetails.earnedCredits} /{" "}
                  {transcriptDetails.attemptedCredits}
                </Detail>
              </dl>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full min-w-[700px] text-left text-sm">
                  <thead className="bg-slate-50 text-slate-600">
                    <tr>
                      <th className="px-3 py-2 font-medium">Course</th>
                      <th className="px-3 py-2 font-medium">Credits</th>
                      <th className="px-3 py-2 font-medium">Grade</th>
                      <th className="px-3 py-2 font-medium">Grade points</th>
                      <th className="px-3 py-2 font-medium">Quality points</th>
                      <th className="px-3 py-2 font-medium">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(transcriptDetails.entries ?? []).map((entry) => (
                      <tr key={entry.id} className="border-t border-slate-100">
                        <td className="px-3 py-2">
                          <span className="block font-medium text-slate-900">
                            {entry.courseCode}
                          </span>
                          <span className="text-xs text-slate-500">
                            {entry.courseTitle}
                          </span>
                        </td>
                        <td className="px-3 py-2">{entry.credits}</td>
                        <td className="px-3 py-2">
                          {entry.letterGrade ?? "—"}
                        </td>
                        <td className="px-3 py-2">
                          {formatNumber(entry.gradePoint)}
                        </td>
                        <td className="px-3 py-2">
                          {formatNumber(entry.qualityPoints)}
                        </td>
                        <td className="px-3 py-2">
                          {entry.isPassed ? "Passed" : "Not passed"}
                        </td>
                      </tr>
                    ))}
                    {(transcriptDetails.entries ?? []).length === 0 && (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-3 py-8 text-center text-slate-500"
                        >
                          No course entries are available.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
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
