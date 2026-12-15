import { Pencil, Trash2 } from "lucide-react";
import type { Course } from "@/types";
import { CourseType } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface CourseTableProps {
  courses: Course[];
  departmentNames: ReadonlyMap<string, string>;
  programNames: ReadonlyMap<string, string>;
  semesterNames: ReadonlyMap<string, string>;
  isPending: boolean;
  errorMessage?: string;
  canEdit: boolean;
  canDelete: boolean;
  isDeletePending: boolean;
  onView: (courseId: string) => void;
  onEdit: (course: Course) => void;
  onDelete: (course: Course) => void;
}

export function CourseTable({
  courses,
  departmentNames,
  programNames,
  semesterNames,
  isPending,
  errorMessage,
  canEdit,
  canDelete,
  isDeletePending,
  onView,
  onEdit,
  onDelete,
}: CourseTableProps) {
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
            <TableHead className="px-4">Course</TableHead>
            <TableHead>Department</TableHead>
            <TableHead>Program</TableHead>
            <TableHead>Semester</TableHead>
            <TableHead>Credits</TableHead>
            <TableHead>Type</TableHead>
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
                Loading courses…
              </TableCell>
            </TableRow>
          ) : courses.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={7}
                className="h-32 text-center text-slate-500"
              >
                No courses available.
              </TableCell>
            </TableRow>
          ) : (
            courses.map((course) => (
              <TableRow key={course.id}>
                <TableCell className="px-4">
                  <button
                    type="button"
                    onClick={() => onView(course.id)}
                    className="text-left"
                  >
                    <span className="block font-semibold text-slate-900 hover:text-[#176b5b]">
                      {course.title}
                    </span>
                    <span className="text-xs text-slate-500">
                      {course.code}
                    </span>
                  </button>
                </TableCell>
                <TableCell className="text-slate-600">
                  {departmentNames.get(course.departmentId) ??
                    course.departmentId}
                </TableCell>
                <TableCell className="text-slate-600">
                  {programNames.get(course.programId) ?? course.programId}
                </TableCell>
                <TableCell className="text-slate-600">
                  {semesterNames.get(course.semesterId) ?? course.semesterId}
                </TableCell>
                <TableCell className="text-slate-700">
                  {course.credits}
                </TableCell>
                <TableCell>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                    {course.type ?? CourseType.CORE}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    {canEdit && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => onEdit(course)}
                        aria-label={`Edit ${course.title}`}
                      >
                        <Pencil aria-hidden="true" />
                      </Button>
                    )}
                    {canDelete && (
                      <Button
                        type="button"
                        variant="destructive"
                        disabled={isDeletePending}
                        onClick={() => onDelete(course)}
                        aria-label={`Delete ${course.title}`}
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
