"use client";

import type { ReactNode } from "react";
import { useGetBatchStudents, useGetSingleBatch } from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import { ErrorState } from "@/components/states/error-state";
import { DetailsSkeleton } from "@/components/ui/details-skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TableSkeleton } from "@/components/ui/table-skeleton";

interface BatchDetailsDialogProps {
  batchId: string | null;
  onOpenChange: (open: boolean) => void;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const getString = (value: unknown) =>
  typeof value === "string" ? value : undefined;

function getStudentRows(value: unknown): Record<string, unknown>[] {
  if (Array.isArray(value)) {
    return value.filter(isRecord);
  }

  if (!isRecord(value)) return [];
  if (Array.isArray(value.data)) return value.data.filter(isRecord);
  if (Array.isArray(value.students)) return value.students.filter(isRecord);
  return [];
}

export function BatchDetailsDialog({
  batchId,
  onOpenChange,
}: BatchDetailsDialogProps) {
  const {
    data: batchResponse,
    isPending: isBatchPending,
    isError: isBatchError,
    error: batchError,
    refetch: refetchBatch,
  } = useGetSingleBatch(batchId ?? "");
  const {
    data: studentsResponse,
    isPending: areStudentsPending,
    isError: areStudentsError,
    error: studentsError,
    refetch: refetchStudents,
  } = useGetBatchStudents(batchId ?? "");

  const batch = batchResponse?.data;
  const students = getStudentRows(studentsResponse?.data);

  return (
    <Dialog
      open={Boolean(batchId)}
      onOpenChange={(open) => {
        if (!open) onOpenChange(false);
      }}
    >
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>{batch?.name ?? "Batch details"}</DialogTitle>
          <DialogDescription>
            Batch information, student statistics, and enrolled students.
          </DialogDescription>
        </DialogHeader>
        {isBatchPending ? (
          <DetailsSkeleton label="Loading batch details" rows={6} />
        ) : isBatchError ? (
          <ErrorState
            compact
            title="Unable to load batch details"
            message={getApiErrorMessage(
              batchError,
              "Unable to load batch details.",
            )}
            onRetry={() => void refetchBatch()}
          />
        ) : batch ? (
          <div className="max-h-[70vh] space-y-6 overflow-y-auto">
            <dl className="grid gap-3 text-sm sm:grid-cols-3">
              <Detail label="Code">{batch.code || "—"}</Detail>
              <Detail label="Program">
                {batch.program?.name ?? batch.programId ?? "—"}
              </Detail>
              <Detail label="Department">
                {batch.program?.department?.name ?? "—"}
              </Detail>
              <Detail label="Admission year">{batch.admissionYear ?? "—"}</Detail>
              <Detail label="Session">{batch.session || "—"}</Detail>
              <Detail label="Shift">{batch.shift ?? "—"}</Detail>
              <Detail label="Current semester">
                {batch.currentSemester ?? "—"}
              </Detail>
              <Detail label="Capacity">{batch.capacity ?? "—"}</Detail>
              <Detail label="Status">{batch.status ?? "—"}</Detail>
              <Detail label="Active">
                {batch.isActive ? "Yes" : "No"}
              </Detail>
              <Detail label="Start date">
                {batch.startDate
                  ? new Date(batch.startDate).toLocaleDateString()
                  : "—"}
              </Detail>
              <Detail label="Expected graduation">
                {batch.expectedGraduation
                  ? new Date(batch.expectedGraduation).toLocaleDateString()
                  : "—"}
              </Detail>
              <Detail label="Students">
                {batch.statistics?.totalStudents ??
                  batch._count?.students ??
                  0}
              </Detail>
              <Detail label="Available seats">
                {batch.statistics?.availableSeats ?? "—"}
              </Detail>
              <Detail label="Utilization">
                {batch.statistics
                  ? `${batch.statistics.utilizationPercent}%`
                  : "—"}
              </Detail>
            </dl>

            {batch.statistics && (
              <section>
                <h3 className="mb-2 text-sm font-semibold text-slate-900">
                  Student status
                </h3>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(batch.statistics.studentsByStatus).map(
                    ([status, count]) => (
                      <span
                        key={status}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700"
                      >
                        {status}: {count}
                      </span>
                    ),
                  )}
                </div>
              </section>
            )}

            <section>
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900">
                  Students
                </h3>
                <span className="text-xs text-slate-500">
                  {batch.statistics?.totalStudents ??
                    batch._count?.students ??
                    students.length}{" "}
                  enrolled
                </span>
              </div>
              {areStudentsPending ? (
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>Student ID</TableHead>
                        <TableHead>Semester</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableSkeleton columns={4} label="Loading students…" />
                    </TableBody>
                  </Table>
                </div>
              ) : areStudentsError ? (
                <ErrorState
                  compact
                  title="Unable to load batch students"
                  message={getApiErrorMessage(
                    studentsError,
                    "Unable to load batch students.",
                  )}
                  onRetry={() => void refetchStudents()}
                />
              ) : students.length === 0 ? (
                <p className="py-4 text-sm text-slate-500">
                  No students are assigned to this batch.
                </p>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>Student ID</TableHead>
                        <TableHead>Semester</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {students.map((student, index) => {
                        const user = isRecord(student.user)
                          ? student.user
                          : {};
                        const studentId =
                          getString(student.studentIdNo) ??
                          getString(student.id) ??
                          `student-${index}`;
                        const name = [
                          getString(user.firstName),
                          getString(user.lastName),
                        ]
                          .filter(Boolean)
                          .join(" ");
                        const email = getString(user.email);
                        const semesterValue = student.semester;
                        const semester = isRecord(semesterValue)
                          ? getString(semesterValue.name) ??
                            getString(semesterValue.code)
                          : typeof semesterValue === "number"
                            ? String(semesterValue)
                            : getString(semesterValue);

                        return (
                          <TableRow key={studentId}>
                            <TableCell className="font-medium text-slate-900">
                              {name || email || studentId}
                            </TableCell>
                            <TableCell>
                              {getString(student.studentIdNo) ?? "—"}
                            </TableCell>
                            <TableCell>{semester ?? "—"}</TableCell>
                            <TableCell>{getString(student.status) ?? "—"}</TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              )}
            </section>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-medium text-slate-900">{children}</dd>
    </div>
  );
}
