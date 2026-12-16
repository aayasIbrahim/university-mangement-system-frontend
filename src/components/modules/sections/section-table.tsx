import { Pencil, Trash2 } from "lucide-react";
import type { Section } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface SectionTableProps {
  sections: Section[];
  courseNames: ReadonlyMap<string, string>;
  semesterNames: ReadonlyMap<string, string>;
  isPending: boolean;
  errorMessage?: string;
  canEdit: boolean;
  canDelete: boolean;
  isDeletePending: boolean;
  onView: (sectionId: string) => void;
  onEdit: (section: Section) => void;
  onDelete: (section: Section) => void;
}

export function SectionTable({
  sections,
  courseNames,
  semesterNames,
  isPending,
  errorMessage,
  canEdit,
  canDelete,
  isDeletePending,
  onView,
  onEdit,
  onDelete,
}: SectionTableProps) {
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
            <TableHead className="px-4">Section</TableHead>
            <TableHead>Course</TableHead>
            <TableHead>Semester</TableHead>
            <TableHead>Room</TableHead>
            <TableHead>Capacity</TableHead>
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
                Loading sections…
              </TableCell>
            </TableRow>
          ) : sections.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={7}
                className="h-32 text-center text-slate-500"
              >
                No sections available.
              </TableCell>
            </TableRow>
          ) : (
            sections.map((section) => (
              <TableRow key={section.id}>
                <TableCell className="px-4">
                  <button
                    type="button"
                    onClick={() => onView(section.id)}
                    className="text-left font-semibold text-slate-900 hover:text-[#176b5b]"
                  >
                    {section.sectionName}
                  </button>
                </TableCell>
                <TableCell className="text-slate-600">
                  {courseNames.get(section.courseId) ?? section.courseId}
                </TableCell>
                <TableCell className="text-slate-600">
                  {semesterNames.get(section.semesterId) ?? section.semesterId}
                </TableCell>
                <TableCell className="text-slate-600">
                  {section.roomNumber || "—"}
                </TableCell>
                <TableCell className="text-slate-700">
                  {section.capacity ?? "—"}
                </TableCell>
                <TableCell>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      section.isActive
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {section.isActive ? "Active" : "Inactive"}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    {canEdit && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => onEdit(section)}
                        aria-label={`Edit section ${section.sectionName}`}
                      >
                        <Pencil aria-hidden="true" />
                      </Button>
                    )}
                    {canDelete && (
                      <Button
                        type="button"
                        variant="destructive"
                        disabled={isDeletePending}
                        onClick={() => onDelete(section)}
                        aria-label={`Delete section ${section.sectionName}`}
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
