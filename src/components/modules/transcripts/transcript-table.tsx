import { Eye, Send } from "lucide-react";
import type { Transcript } from "@/types";
import { ErrorState } from "@/components/states/error-state";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TableSkeleton } from "@/components/ui/table-skeleton";

interface TranscriptTableProps {
  transcripts: Transcript[];
  isPending: boolean;
  errorMessage?: string;
  onRetry?: () => void;
  canPublish: boolean;
  isPublishPending: boolean;
  onView: (transcript: Transcript) => void;
  onPublish: (transcript: Transcript) => void;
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

function semesterLabel(transcript: Transcript) {
  return (
    [transcript.semester?.name, transcript.semester?.code]
      .filter(Boolean)
      .join(" · ") || transcript.semesterId
  );
}

export function TranscriptTable({
  transcripts,
  isPending,
  errorMessage,
  onRetry,
  canPublish,
  isPublishPending,
  onView,
  onPublish,
}: TranscriptTableProps) {
  if (errorMessage) {
    return (
      <ErrorState
        compact
        title="Unable to load records"
        message={errorMessage}
        onRetry={onRetry}
      />
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <Table className="min-w-[900px]">
        <TableHeader>
          <TableRow className="bg-slate-50 hover:bg-slate-50">
            <TableHead className="px-4">Student</TableHead>
            <TableHead>Semester</TableHead>
            <TableHead>SGPA</TableHead>
            <TableHead>CGPA</TableHead>
            <TableHead>Credits earned</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isPending ? (
            <TableSkeleton columns={7} label="Loading transcripts…" />
          ) : transcripts.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="h-32 text-center text-slate-500">
                No transcripts found.
              </TableCell>
            </TableRow>
          ) : (
            transcripts.map((transcript) => (
              <TableRow key={transcript.id}>
                <TableCell className="px-4">
                  <span className="block font-medium text-slate-900">
                    {studentLabel(transcript)}
                  </span>
                  {transcript.student?.studentIdNo && (
                    <span className="text-xs text-slate-500">
                      {transcript.student.studentIdNo}
                    </span>
                  )}
                </TableCell>
                <TableCell className="text-slate-700">
                  {semesterLabel(transcript)}
                </TableCell>
                <TableCell className="text-slate-700">
                  {Number(transcript.sgpa).toFixed(2)}
                </TableCell>
                <TableCell className="text-slate-700">
                  {Number(transcript.cgpa).toFixed(2)}
                </TableCell>
                <TableCell className="text-slate-700">
                  {transcript.earnedCredits} / {transcript.attemptedCredits}
                </TableCell>
                <TableCell>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      transcript.status === "PUBLISHED"
                        ? "bg-emerald-50 text-emerald-700"
                        : transcript.status === "REVOKED"
                          ? "bg-red-50 text-red-700"
                          : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {transcript.status}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => onView(transcript)}
                      aria-label={`View transcript for ${studentLabel(transcript)}`}
                    >
                      <Eye aria-hidden="true" />
                    </Button>
                    {canPublish && transcript.status !== "PUBLISHED" && (
                      <Button
                        type="button"
                        variant="outline"
                        disabled={isPublishPending}
                        onClick={() => onPublish(transcript)}
                        aria-label={`Publish transcript for ${studentLabel(transcript)}`}
                      >
                        <Send aria-hidden="true" />
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
