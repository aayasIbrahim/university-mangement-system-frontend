"use client";

import { FileText, Plus, Search } from "lucide-react";
import { useEffect, useState } from "react";
import type { Batch, Semester, Transcript, TranscriptStatus } from "@/types";
import { TranscriptStatus as TranscriptStatuses } from "@/types";
import {
  useGenerateTranscript,
  useGetAllBatches,
  useGetAllSemesters,
  useGetAllTranscripts,
  useGetBatchStudents,
  useGetMyTranscripts,
  useGetSingleTranscript,
  usePublishTranscript,
} from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import {
  GenerateTranscriptZodSchema,
  type TranscriptQuery,
} from "@/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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

export default function TranscriptsModule({ mode }: TranscriptsModuleProps) {
  const permissions = permissionsByMode[mode];
  const isStudent = mode === "student";
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<TranscriptStatus | "">("");
  const [isGenerateOpen, setIsGenerateOpen] = useState(false);
  const [selectedBatchId, setSelectedBatchId] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [selectedSemesterId, setSelectedSemesterId] = useState("");
  const [viewingTranscriptId, setViewingTranscriptId] = useState<string | null>(
    null,
  );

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
  } = useGetAllTranscripts(query, !isStudent);
  const {
    data: myTranscriptsResponse,
    isPending: areMyTranscriptsPending,
    isError: areMyTranscriptsError,
    error: myTranscriptsError,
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
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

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
      setPage(1);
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
            setPage(1);
            setSearchTerm(searchInput.trim());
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
        <select
          value={statusFilter}
          onChange={(event) => {
            setPage(1);
            setStatusFilter(event.target.value as TranscriptStatus | "");
          }}
          aria-label="Filter transcripts by status"
          className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm"
        >
          <option value="">All statuses</option>
          {Object.values(TranscriptStatuses).map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <TranscriptTable
        transcripts={transcripts}
        isPending={isPending}
        errorMessage={
          isError
            ? getApiErrorMessage(transcriptError, "Unable to load transcripts.")
            : undefined
        }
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
            onClick={() => setPage((current) => current - 1)}
          >
            Previous
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={page >= totalPages || isPending}
            onClick={() => setPage((current) => current + 1)}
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
            <label className="block space-y-1.5 text-sm font-medium text-slate-700">
              <span>Batch</span>
              <select
                value={selectedBatchId}
                onChange={(event) => {
                  setSelectedBatchId(event.target.value);
                  setSelectedStudentId("");
                }}
                disabled={areBatchesPending || areBatchesError}
                className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm disabled:bg-slate-100"
                required
              >
                <option value="">
                  {areBatchesPending ? "Loading batches…" : "Select a batch"}
                </option>
                {batches.map((batch: Batch) => (
                  <option key={batch.id} value={batch.id}>
                    {batch.name}
                    {batch.code ? ` (${batch.code})` : ""}
                  </option>
                ))}
              </select>
            </label>
            <label className="block space-y-1.5 text-sm font-medium text-slate-700">
              <span>Student</span>
              <select
                value={selectedStudentId}
                onChange={(event) => setSelectedStudentId(event.target.value)}
                disabled={!selectedBatchId || areStudentsPending || areStudentsError}
                className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm disabled:bg-slate-100"
                required
              >
                <option value="">
                  {!selectedBatchId
                    ? "Select a batch first"
                    : areStudentsPending
                      ? "Loading students…"
                      : "Select a student"}
                </option>
                {students.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.name}
                    {student.studentIdNo ? ` · ${student.studentIdNo}` : ""}
                  </option>
                ))}
              </select>
            </label>
            {selectedBatchId &&
              !areStudentsPending &&
              !areStudentsError &&
              students.length === 0 && (
                <p className="text-sm text-slate-500">
                  No active students are available in this batch.
                </p>
              )}
            <label className="block space-y-1.5 text-sm font-medium text-slate-700">
              <span>Semester</span>
              <select
                value={selectedSemesterId}
                onChange={(event) => setSelectedSemesterId(event.target.value)}
                disabled={areSemestersPending || areSemestersError}
                className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm disabled:bg-slate-100"
                required
              >
                <option value="">
                  {areSemestersPending
                    ? "Loading semesters…"
                    : "Select a semester"}
                </option>
                {semesters.map((semester: Semester) => (
                  <option key={semester.id} value={semester.id}>
                    {semester.name}
                    {semester.code ? ` (${semester.code})` : ""}
                  </option>
                ))}
              </select>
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
            <p className="text-sm text-slate-500">Loading transcript…</p>
          ) : areDetailsError ? (
            <p role="alert" className="text-sm text-red-700">
              {getApiErrorMessage(detailsError, "Unable to load transcript.")}
            </p>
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
