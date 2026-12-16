"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import type {
  AttendanceRecord,
  AttendanceStatus as AttendanceStatusValue,
  CourseEnrollment,
  MarkAttendancePayload,
} from "@/types";
import { AttendanceStatus } from "@/types";
import { MarkAttendanceZodSchema } from "@/validations";
import { getApiErrorMessage } from "@/lib/api-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface MarkAttendanceFormProps {
  classSessionId: string;
  sectionId: string;
  sectionName: string;
  enrollments: CourseEnrollment[];
  existingRecords: AttendanceRecord[];
  isPending: boolean;
  onSubmit: (
    classSessionId: string,
    payload: MarkAttendancePayload,
  ) => Promise<void>;
}

interface AttendanceFormValues {
  attendances: Array<{
    studentId: string;
    status: AttendanceStatusValue | "";
    remarks: string;
  }>;
}

function studentName(enrollment: CourseEnrollment) {
  const name = [
    enrollment.student?.user?.firstName,
    enrollment.student?.user?.lastName,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    name ||
    enrollment.student?.studentIdNo ||
    enrollment.studentId
  );
}

function getAttendanceStatus(value: string): AttendanceStatusValue | "" {
  return (
    Object.values(AttendanceStatus).find((status) => status === value) ?? ""
  );
}

export function MarkAttendanceForm({
  classSessionId,
  sectionId,
  sectionName,
  enrollments,
  existingRecords,
  isPending,
  onSubmit,
}: MarkAttendanceFormProps) {
  const [formError, setFormError] = useState("");

  const existingByStudent = new Map(
    existingRecords.map((record) => [record.studentId, record]),
  );
  const students = enrollments.filter(
    (enrollment) =>
      enrollment.sectionId === sectionId &&
      enrollment.status !== "DROPPED",
  );
  const defaultValues: AttendanceFormValues = {
    attendances: students.map((enrollment) => {
      const existing = existingByStudent.get(enrollment.studentId);
      return {
        studentId: enrollment.studentId,
        status: existing?.status ?? "",
        remarks: existing?.remarks ?? "",
      };
    }),
  };
  const form = useForm({
    defaultValues,
    onSubmit: async ({ value }) => {
      setFormError("");
      const payload = {
        attendances: value.attendances.flatMap((attendance) => {
          if (!attendance.status) return [];
          return [
            {
              studentId: attendance.studentId,
              status: attendance.status,
              ...(attendance.remarks.trim()
                ? { remarks: attendance.remarks.trim() }
                : {}),
            },
          ];
        }),
      };
      const parsed = MarkAttendanceZodSchema.safeParse(payload);

      if (!parsed.success) {
        setFormError(
          parsed.error.issues[0]?.message ?? "Select attendance statuses.",
        );
        return;
      }

      try {
        await onSubmit(classSessionId, parsed.data);
      } catch (error) {
        setFormError(getApiErrorMessage(error, "Unable to save attendance."));
      }
    },
  });

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
      className="space-y-4"
    >
      <div>
        <h3 className="font-semibold text-slate-900">
          Mark attendance · {sectionName}
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Session ID {classSessionId}. The section must match the class session.
        </p>
      </div>
      {students.length === 0 ? (
        <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
          No enrolled students are available for this section.
        </p>
      ) : (
        <div className="space-y-3">
          {students.map((enrollment, index) => {
            return (
              <div
                key={enrollment.studentId}
                className="grid gap-3 rounded-xl border border-slate-200 p-3 sm:grid-cols-[minmax(0,1fr)_160px_minmax(0,1fr)] sm:items-center"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-900">
                    {studentName(enrollment)}
                  </p>
                  {enrollment.student?.user?.email && (
                    <p className="truncate text-xs text-slate-500">
                      {enrollment.student.user.email}
                    </p>
                  )}
                </div>
                <form.Field name={`attendances[${index}].status`}>
                  {(field) => (
                    <select
                      aria-label={`Attendance status for ${studentName(enrollment)}`}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(getAttendanceStatus(event.target.value))
                      }
                      className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
                    >
                      <option value="">Select status</option>
                      {Object.values(AttendanceStatus).map((status) => (
                        <option key={status} value={status}>
                          {status.charAt(0) + status.slice(1).toLowerCase()}
                        </option>
                      ))}
                    </select>
                  )}
                </form.Field>
                <form.Field name={`attendances[${index}].remarks`}>
                  {(field) => (
                    <Input
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      maxLength={255}
                      placeholder="Optional remarks"
                      aria-label={`Remarks for ${studentName(enrollment)}`}
                    />
                  )}
                </form.Field>
              </div>
            );
          })}
        </div>
      )}
      {formError && (
        <p role="alert" className="text-sm text-red-700">
          {formError}
        </p>
      )}
      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <Button
            type="submit"
            disabled={isPending || isSubmitting || students.length === 0}
            className="h-9 rounded-lg bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
          >
            {isPending || isSubmitting
              ? "Saving attendance…"
              : "Save attendance"}
          </Button>
        )}
      </form.Subscribe>
    </form>
  );
}
