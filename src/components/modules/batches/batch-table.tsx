import {
  ArrowUp,
  GraduationCap,
  Pencil,
  Trash2,
} from "lucide-react";
import type { Batch } from "@/types";
import { BatchStatus } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface BatchTableProps {
  batches: Batch[];
  isPending: boolean;
  errorMessage?: string;
  canEdit: boolean;
  canDelete: boolean;
  canAdvance: boolean;
  isDeletePending: boolean;
  isPromotePending: boolean;
  isGraduatePending: boolean;
  onView: (batchId: string) => void;
  onEdit: (batch: Batch) => void;
  onDelete: (batch: Batch) => void;
  onPromote: (batch: Batch) => void;
  onGraduate: (batch: Batch) => void;
}

export function BatchTable({
  batches,
  isPending,
  errorMessage,
  canEdit,
  canDelete,
  canAdvance,
  isDeletePending,
  isPromotePending,
  isGraduatePending,
  onView,
  onEdit,
  onDelete,
  onPromote,
  onGraduate,
}: BatchTableProps) {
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
      <Table className="min-w-[900px]">
        <TableHeader>
          <TableRow className="bg-slate-50 hover:bg-slate-50">
            <TableHead className="px-4">Batch</TableHead>
            <TableHead>Program</TableHead>
            <TableHead>Admission</TableHead>
            <TableHead>Semester</TableHead>
            <TableHead>Students</TableHead>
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
                Loading batches…
              </TableCell>
            </TableRow>
          ) : batches.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={7}
                className="h-32 text-center text-slate-500"
              >
                No batches available.
              </TableCell>
            </TableRow>
          ) : (
            batches.map((batch) => {
              const status = batch.status ?? BatchStatus.UPCOMING;
              const enrolled = batch._count?.students ?? 0;
              const maxSemesters = (batch.program?.durationYears ?? 4) * 2;
              const isFinalSemester =
                (batch.currentSemester ?? 1) >= maxSemesters;
              const canPromoteBatch =
                canAdvance &&
                status === BatchStatus.RUNNING &&
                !isFinalSemester;
              const canGraduateBatch =
                canAdvance && status === BatchStatus.RUNNING;

              return (
                <TableRow key={batch.id}>
                  <TableCell className="px-4">
                    <button
                      type="button"
                      onClick={() => onView(batch.id)}
                      className="text-left"
                    >
                      <span className="block font-semibold text-slate-900 hover:text-[#176b5b]">
                        {batch.name}
                      </span>
                      <span className="text-xs text-slate-500">
                        {batch.code ?? "No code"}
                      </span>
                    </button>
                  </TableCell>
                  <TableCell>
                    <span className="block font-medium text-slate-700">
                      {batch.program?.name ?? "Unknown program"}
                    </span>
                    <span className="text-xs text-slate-500">
                      {batch.program?.code ?? batch.programId ?? ""}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="block text-slate-700">
                      {batch.admissionYear ?? "—"}
                    </span>
                    <span className="text-xs text-slate-500">
                      {batch.session || batch.shift || ""}
                    </span>
                  </TableCell>
                  <TableCell className="text-slate-700">
                    {batch.currentSemester ?? "—"} / {maxSemesters}
                  </TableCell>
                  <TableCell className="text-slate-700">
                    {enrolled} / {batch.capacity ?? "—"}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        batch.isActive
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-1">
                      {canEdit && (
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => onEdit(batch)}
                          aria-label={`Edit ${batch.name}`}
                        >
                          <Pencil aria-hidden="true" />
                        </Button>
                      )}
                      {canPromoteBatch && (
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => onPromote(batch)}
                          disabled={isPromotePending}
                          aria-label={`Promote ${batch.name}`}
                          title="Promote active students"
                        >
                          <ArrowUp aria-hidden="true" />
                        </Button>
                      )}
                      {canGraduateBatch && (
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => onGraduate(batch)}
                          disabled={isGraduatePending}
                          aria-label={`Graduate ${batch.name}`}
                          title="Graduate batch"
                        >
                          <GraduationCap aria-hidden="true" />
                        </Button>
                      )}
                      {canDelete && (
                        <Button
                          type="button"
                          variant="destructive"
                          onClick={() => onDelete(batch)}
                          disabled={isDeletePending}
                          aria-label={`Delete ${batch.name}`}
                        >
                          <Trash2 aria-hidden="true" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
}
