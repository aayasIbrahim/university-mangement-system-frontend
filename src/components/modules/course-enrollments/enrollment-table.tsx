import { Pencil, UserRoundX } from "lucide-react";
import type { CourseEnrollment } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface EnrollmentTableProps {
  enrollments: CourseEnrollment[];
  isPending: boolean;
  errorMessage?: string;
  isDropPending: boolean;
  canUpdateMarks: boolean;
  canDrop: boolean;
  onUpdateMarks: (enrollment: CourseEnrollment) => void;
  onDrop: (enrollment: CourseEnrollment) => void;
}

function studentLabel(enrollment: CourseEnrollment) {
  const name = [
    enrollment.student?.user?.firstName,
    enrollment.student?.user?.lastName,
  ]
    .filter(Boolean)
    .join(" ");

  if (name) return name;
  return (
    enrollment.student?.studentIdNo ??
    enrollment.student?.user?.email ??
    enrollment.studentId
  );
}

export function EnrollmentTable({
  enrollments,
  isPending,
  errorMessage,
  isDropPending,
  canUpdateMarks,
  canDrop,
  onUpdateMarks,
  onDrop,
}: EnrollmentTableProps) {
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
      <Table className="min-w-[850px]">
        <TableHeader>
          <TableRow className="bg-slate-50 hover:bg-slate-50">
            <TableHead className="px-4">Course</TableHead>
            <TableHead>Section</TableHead>
            <TableHead>Semester</TableHead>
            <TableHead>Student</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Grade / Mark</TableHead>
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
                Loading enrollments…
              </TableCell>
            </TableRow>
          ) : enrollments.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={7}
                className="h-32 text-center text-slate-500"
              >
                No enrollments found.
              </TableCell>
            </TableRow>
          ) : (
            enrollments.map((enrollment) => {
              const status = enrollment.status ?? "ENROLLED";
              return (
                <TableRow key={enrollment.id}>
                  <TableCell className="px-4">
                    <div className="font-semibold text-slate-900">
                      {enrollment.course?.title ??
                        enrollment.course?.code ??
                        enrollment.courseId ??
                        "Course"}
                    </div>
                    {enrollment.course?.code && (
                      <div className="text-xs text-slate-500">
                        {enrollment.course.code}
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="text-slate-700">
                    {enrollment.section?.sectionName ??
                      enrollment.sectionId}
                    {enrollment.section?.roomNumber && (
                      <div className="text-xs text-slate-500">
                        Room {enrollment.section.roomNumber}
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="text-slate-700">
                    {enrollment.semester?.name ??
                      enrollment.semester?.code ??
                      enrollment.semesterId ??
                      "—"}
                  </TableCell>
                  <TableCell className="text-slate-700">
                    {studentLabel(enrollment)}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        status === "ENROLLED"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {status.replaceAll("_", " ")}
                    </span>
                  </TableCell>
                  <TableCell className="text-slate-700">
                    {enrollment.finalLetterGrade ??
                      enrollment.totalMark ??
                      "Not graded"}
                    {enrollment.finalGradePoint !== undefined &&
                      enrollment.finalGradePoint !== null && (
                        <div className="text-xs text-slate-500">
                          GPA {enrollment.finalGradePoint}
                        </div>
                      )}
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-1">
                      {canUpdateMarks && status === "ENROLLED" && (
                        <Button
                          type="button"
                          variant="outline"
                          aria-label={`Update marks for ${enrollment.course?.title ?? "enrollment"}`}
                          onClick={() => onUpdateMarks(enrollment)}
                        >
                          <Pencil aria-hidden="true" />
                        </Button>
                      )}
                      {canDrop && status === "ENROLLED" && (
                        <Button
                          type="button"
                          variant="outline"
                          disabled={isDropPending}
                          aria-label={`Drop ${enrollment.course?.title ?? "enrollment"}`}
                          onClick={() => onDrop(enrollment)}
                        >
                          <UserRoundX aria-hidden="true" />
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
