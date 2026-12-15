import { Pencil, Trash2 } from "lucide-react";
import type { Semester } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface SemesterTableProps {
  semesters: Semester[];
  isPending: boolean;
  errorMessage?: string;
  canEdit: boolean;
  canDelete: boolean;
  isDeletePending: boolean;
  onView: (semesterId: string) => void;
  onEdit: (semester: Semester) => void;
  onDelete: (semester: Semester) => void;
}

export function SemesterTable({
  semesters,
  isPending,
  errorMessage,
  canEdit,
  canDelete,
  isDeletePending,
  onView,
  onEdit,
  onDelete,
}: SemesterTableProps) {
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
            <TableHead className="px-4">Semester</TableHead>
            <TableHead>Code</TableHead>
            <TableHead>Start date</TableHead>
            <TableHead>End date</TableHead>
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
                Loading semesters…
              </TableCell>
            </TableRow>
          ) : semesters.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="h-32 text-center text-slate-500"
              >
                No semesters available.
              </TableCell>
            </TableRow>
          ) : (
            semesters.map((semester) => (
              <TableRow key={semester.id}>
                <TableCell className="px-4">
                  <button
                    type="button"
                    onClick={() => onView(semester.id)}
                    className="text-left font-semibold text-slate-900 hover:text-[#176b5b]"
                  >
                    {semester.name}
                  </button>
                </TableCell>
                <TableCell className="font-medium text-slate-700">
                  {semester.code}
                </TableCell>
                <TableCell className="text-slate-600">
                  {new Date(semester.startDate).toLocaleDateString()}
                </TableCell>
                <TableCell className="text-slate-600">
                  {new Date(semester.endDate).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {semester.isCurrent && (
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                        Current
                      </span>
                    )}
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        semester.isActive
                          ? "bg-blue-50 text-blue-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {semester.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    {canEdit && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => onEdit(semester)}
                        aria-label={`Edit ${semester.name}`}
                      >
                        <Pencil aria-hidden="true" />
                      </Button>
                    )}
                    {canDelete && (
                      <Button
                        type="button"
                        variant="destructive"
                        disabled={isDeletePending || semester.isCurrent}
                        onClick={() => onDelete(semester)}
                        aria-label={`Delete ${semester.name}`}
                        title={
                          semester.isCurrent
                            ? "Set another semester as current before deleting"
                            : undefined
                        }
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
