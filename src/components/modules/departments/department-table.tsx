import { Building2, Pencil, Trash2 } from "lucide-react";
import type { Department } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface DepartmentTableProps {
  departments: Department[];
  isPending: boolean;
  errorMessage?: string;
  isDeletePending: boolean;
  canEdit: boolean;
  canDelete: boolean;
  emptyMessage: string;
  onView: (departmentId: string) => void;
  onEdit: (department: Department) => void;
  onAssignAdmin: (department: Department) => void;
  onDelete: (department: Department) => void;
}

export function DepartmentTable({
  departments,
  isPending,
  errorMessage,
  isDeletePending,
  canEdit,
  canDelete,
  emptyMessage,
  onView,
  onEdit,
  onAssignAdmin,
  onDelete,
}: DepartmentTableProps) {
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
            <TableHead className="px-4">Department</TableHead>
            <TableHead>Code</TableHead>
            <TableHead>Admin ID</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isPending ? (
            <TableRow>
              <TableCell
                colSpan={5}
                className="h-32 text-center text-slate-500"
              >
                Loading departments…
              </TableCell>
            </TableRow>
          ) : departments.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={5}
                className="h-32 text-center text-slate-500"
              >
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            departments.map((department) => (
              <TableRow key={department.id}>
                <TableCell className="px-4">
                  <button
                    type="button"
                    onClick={() => onView(department.id)}
                    className="flex items-center gap-3 text-left"
                  >
                    <span className="grid size-9 place-items-center rounded-lg bg-[#eaf4ef] text-[#176b5b]">
                      <Building2 aria-hidden="true" className="size-4" />
                    </span>
                    <span>
                      <span className="block font-semibold text-slate-900">
                        {department.name}
                      </span>
                      <span className="block max-w-64 truncate text-xs text-slate-500">
                        {department.description || "No description"}
                      </span>
                    </span>
                  </button>
                </TableCell>
                <TableCell className="font-medium text-slate-700">
                  {department.code}
                </TableCell>
                <TableCell className="max-w-40 truncate text-slate-600">
                  {department.adminId || "Unassigned"}
                </TableCell>
                <TableCell>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      department.isActive
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {department.isActive ? "Active" : "Inactive"}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    {canEdit && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => onEdit(department)}
                        aria-label={`Edit ${department.name}`}
                      >
                        <Pencil aria-hidden="true" />
                      </Button>
                    )}
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => onAssignAdmin(department)}
                      aria-label={`Assign admin to ${department.name}`}
                    >
                      Admin
                    </Button>
                    {canDelete && (
                      <Button
                        type="button"
                        variant="destructive"
                        disabled={isDeletePending}
                        onClick={() => onDelete(department)}
                        aria-label={`Delete ${department.name}`}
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
