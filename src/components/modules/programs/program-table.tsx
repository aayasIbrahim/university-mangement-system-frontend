import { Pencil, Trash2 } from "lucide-react";
import type { Program } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface ProgramTableProps {
  programs: Program[];
  departmentNames: ReadonlyMap<string, string>;
  isPending: boolean;
  errorMessage?: string;
  isDeletePending: boolean;
  canEdit: boolean;
  canDelete: boolean;
  onView: (programId: string) => void;
  onEdit: (program: Program) => void;
  onDelete: (program: Program) => void;
}

export function ProgramTable({
  programs,
  departmentNames,
  isPending,
  errorMessage,
  isDeletePending,
  canEdit,
  canDelete,
  onView,
  onEdit,
  onDelete,
}: ProgramTableProps) {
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
      <Table className="min-w-[760px]">
        <TableHeader>
          <TableRow className="bg-slate-50 hover:bg-slate-50">
            <TableHead className="px-4">Program</TableHead>
            <TableHead>Code</TableHead>
            <TableHead>Department</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isPending ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="h-32 text-center text-slate-500"
              >
                Loading programs…
              </TableCell>
            </TableRow>
          ) : programs.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="h-32 text-center text-slate-500"
              >
                No programs available.
              </TableCell>
            </TableRow>
          ) : (
            programs.map((program) => (
              <TableRow key={program.id}>
                <TableCell className="px-4">
                  <button
                    type="button"
                    onClick={() => onView(program.id)}
                    className="text-left font-semibold text-slate-900 hover:text-[#176b5b]"
                  >
                    {program.name}
                  </button>
                </TableCell>
                <TableCell className="font-medium text-slate-700">
                  {program.code}
                </TableCell>
                <TableCell className="text-slate-600">
                  {departmentNames.get(program.departmentId) ??
                    program.departmentId}
                </TableCell>
                <TableCell className="text-slate-600">
                  {program.type.replaceAll("_", " ")}
                </TableCell>
                <TableCell>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      program.isActive
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {program.isActive ? "Active" : "Inactive"}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    {canEdit && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => onEdit(program)}
                        aria-label={`Edit ${program.name}`}
                      >
                        <Pencil aria-hidden="true" />
                      </Button>
                    )}
                    {canDelete && (
                      <Button
                        type="button"
                        variant="destructive"
                        disabled={isDeletePending}
                        onClick={() => onDelete(program)}
                        aria-label={`Delete ${program.name}`}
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
