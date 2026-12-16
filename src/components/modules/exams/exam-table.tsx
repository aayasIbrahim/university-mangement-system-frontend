import { Eye, FilePenLine, Pencil, Trash2 } from "lucide-react";
import type { Exam } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface ExamTableProps {
  exams: Exam[];
  isPending: boolean;
  errorMessage?: string;
  isDeletePending: boolean;
  canEdit: (exam: Exam) => boolean;
  canDelete: (exam: Exam) => boolean;
  canSubmitMarks: (exam: Exam) => boolean;
  onView: (exam: Exam) => void;
  onEdit: (exam: Exam) => void;
  onDelete: (exam: Exam) => void;
  onSubmitMarks: (exam: Exam) => void;
}

function instructorLabel(exam: Exam) {
  const name = [
    exam.instructor?.user?.firstName,
    exam.instructor?.user?.lastName,
  ]
    .filter(Boolean)
    .join(" ");
  return name || exam.instructor?.user?.email || exam.instructorId;
}

export function ExamTable({
  exams,
  isPending,
  errorMessage,
  isDeletePending,
  canEdit,
  canDelete,
  canSubmitMarks,
  onView,
  onEdit,
  onDelete,
  onSubmitMarks,
}: ExamTableProps) {
  if (errorMessage) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
      >
        {errorMessage}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <Table className="min-w-[1000px]">
        <TableHeader>
          <TableRow className="bg-slate-50 hover:bg-slate-50">
            <TableHead className="px-4">Exam</TableHead>
            <TableHead>Section / Course</TableHead>
            <TableHead>Date & time</TableHead>
            <TableHead>Instructor</TableHead>
            <TableHead>Marks</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isPending ? (
            <TableRow>
              <TableCell
                colSpan={7}
                className="h-32 text-center text-slate-500"
              >
                Loading exams…
              </TableCell>
            </TableRow>
          ) : exams.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={7}
                className="h-32 text-center text-slate-500"
              >
                No exams found.
              </TableCell>
            </TableRow>
          ) : (
            exams.map((exam) => (
              <TableRow key={exam.id}>
                <TableCell className="px-4">
                  <button
                    type="button"
                    onClick={() => onView(exam)}
                    className="text-left"
                  >
                    <span className="block font-semibold text-slate-900 hover:text-[#176b5b]">
                      {exam.title}
                    </span>
                    <span className="text-xs text-slate-500">
                      {exam.type.replaceAll("_", " ")}
                    </span>
                  </button>
                </TableCell>
                <TableCell className="text-slate-600">
                  <span className="block">
                    {exam.section?.sectionName ?? exam.sectionId}
                  </span>
                  <span className="text-xs text-slate-500">
                    {exam.section?.course?.code ??
                      exam.section?.course?.title ??
                      ""}
                  </span>
                </TableCell>
                <TableCell className="text-slate-700">
                  <span className="block">
                    {new Date(exam.examDate).toLocaleDateString()}
                  </span>
                  <span className="text-xs text-slate-500">
                    {exam.startTime}–{exam.endTime}
                    {exam.roomNumber ? ` · ${exam.roomNumber}` : ""}
                  </span>
                </TableCell>
                <TableCell className="text-slate-600">
                  {instructorLabel(exam)}
                </TableCell>
                <TableCell className="text-slate-700">
                  {exam.totalMarks} / {exam.weightage}%
                </TableCell>
                <TableCell>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      exam.status === "PUBLISHED"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {exam.status.replaceAll("_", " ")}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => onView(exam)}
                      aria-label={`View ${exam.title}`}
                    >
                      <Eye aria-hidden="true" />
                    </Button>
                    {canSubmitMarks(exam) && exam.status !== "PUBLISHED" && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => onSubmitMarks(exam)}
                        aria-label={`Submit marks for ${exam.title}`}
                      >
                        <FilePenLine aria-hidden="true" />
                      </Button>
                    )}
                    {canEdit(exam) && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => onEdit(exam)}
                        aria-label={`Edit ${exam.title}`}
                      >
                        <Pencil aria-hidden="true" />
                      </Button>
                    )}
                    {canDelete(exam) && (
                      <Button
                        type="button"
                        variant="destructive"
                        disabled={
                          isDeletePending || exam.status === "PUBLISHED"
                        }
                        onClick={() => onDelete(exam)}
                        aria-label={`Delete ${exam.title}`}
                      >
                        <Trash2 aria-hidden="true" />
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
