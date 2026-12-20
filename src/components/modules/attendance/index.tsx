"use client";

import { useEffect, useState } from "react";
import type {
  AttendanceRecord,
  AttendanceStatus,
  CourseEnrollment,
  MarkAttendancePayload,
} from "@/types";
import {
  useGetMyEnrollments,
  useGetSessionAttendance,
  useGetStudentAttendance,
  useMarkSessionAttendance,
  useUpdateAttendance,
  useUrlState,
} from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SelectField } from "@/components/ui/select-field";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import { ErrorState } from "@/components/states/error-state";
import { z } from "zod";
import { MarkAttendanceForm } from "@/components/forms/attendance/mark-attendance-form";
import { AttendanceRecordsTable } from "./attendance-records-table";

type AttendanceModuleMode =
  | "superadmin"
  | "registrar"
  | "departmentAdmin"
  | "instructor"
  | "student";

interface AttendanceModuleProps {
  mode: AttendanceModuleMode;
}

const permissionsByMode = {
  superadmin: { canMark: true, canEdit: true },
  registrar: { canMark: false, canEdit: false },
  departmentAdmin: { canMark: true, canEdit: true },
  instructor: { canMark: true, canEdit: true },
  student: { canMark: false, canEdit: false },
} satisfies Record<
  AttendanceModuleMode,
  { canMark: boolean; canEdit: boolean }
>;

const workspaceLabels: Record<AttendanceModuleMode, string> = {
  superadmin: "Super admin workspace",
  registrar: "Registrar workspace",
  departmentAdmin: "Department admin workspace",
  instructor: "Instructor workspace",
  student: "Student workspace",
};

const uuidSchema = z.string().uuid("Enter a valid UUID.");
const ATTENDANCE_URL_DEFAULTS = { session: "", student: "" };

const isEnrolled = (enrollment: CourseEnrollment) =>
  enrollment.status === undefined || enrollment.status === "ENROLLED";

const getSectionLabel = (enrollment: CourseEnrollment) => {
  const sectionName =
    enrollment.section?.sectionName ?? enrollment.sectionId;
  const courseName =
    enrollment.course?.code ??
    enrollment.course?.title ??
    enrollment.courseId;
  return courseName ? `${courseName} · ${sectionName}` : sectionName;
};

export default function AttendanceModule({ mode }: AttendanceModuleProps) {
  const permissions = permissionsByMode[mode];
  const isStudent = mode === "student";
  const {
    data: enrollmentsResponse,
    isPending: areEnrollmentsPending,
    isError: areEnrollmentsError,
    error: enrollmentsError,
    refetch: refetchEnrollments,
  } = useGetMyEnrollments(mode !== "registrar");
  const enrollments = enrollmentsResponse?.data ?? [];
  const ownStudentId = isStudent
    ? enrollments.find((enrollment) => enrollment.studentId)?.studentId ?? ""
    : "";
  const enrolledSections = new Map<string, string>();
  for (const enrollment of enrollments) {
    if (isEnrolled(enrollment)) {
      enrolledSections.set(enrollment.sectionId, getSectionLabel(enrollment));
    }
  }
  const markableEnrollments = enrollments.filter(isEnrolled);

  const [urlState, setUrlState] = useUrlState(ATTENDANCE_URL_DEFAULTS);
  const sessionQueryId = uuidSchema.safeParse(urlState.session).success
    ? urlState.session
    : "";
  const studentQueryId = uuidSchema.safeParse(urlState.student).success
    ? urlState.student
    : "";
  const [sessionIdInput, setSessionIdInput] = useState(sessionQueryId);
  const [sessionIdError, setSessionIdError] = useState("");
  const [selectedSectionId, setSelectedSectionId] = useState("");
  const [studentIdInput, setStudentIdInput] = useState(studentQueryId);
  const [studentIdError, setStudentIdError] = useState("");

  useEffect(() => {
    setSessionIdInput(sessionQueryId);
  }, [sessionQueryId]);

  useEffect(() => {
    setStudentIdInput(studentQueryId);
  }, [studentQueryId]);

  const {
    data: sessionResponse,
    isPending: isSessionPending,
    isError: isSessionError,
    error: sessionError,
    refetch: refetchSession,
  } = useGetSessionAttendance(sessionQueryId, { page: 1, limit: 100 });
  const resolvedStudentId = isStudent ? ownStudentId : studentQueryId;
  const {
    data: studentResponse,
    isPending: isStudentPending,
    isError: isStudentError,
    error: studentError,
    refetch: refetchStudent,
  } = useGetStudentAttendance(resolvedStudentId, { page: 1, limit: 100 });

  const markAttendance = useMarkSessionAttendance();
  const updateAttendance = useUpdateAttendance();
  const sessionRecords = sessionResponse?.data ?? [];
  const studentRecords = studentResponse?.data ?? [];
  const selectedSectionName =
    enrolledSections.get(selectedSectionId) ?? selectedSectionId;

  const searchSession = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = uuidSchema.safeParse(sessionIdInput.trim());
    if (!parsed.success) {
      setSessionIdError(parsed.error.issues[0]?.message ?? "Enter a valid UUID.");
      return;
    }
    setSessionIdError("");
    setUrlState({ session: parsed.data });
  };

  const searchStudent = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = uuidSchema.safeParse(studentIdInput.trim());
    if (!parsed.success) {
      setStudentIdError(parsed.error.issues[0]?.message ?? "Enter a valid UUID.");
      return;
    }
    setStudentIdError("");
    setUrlState({ student: parsed.data });
  };

  const handleMarkAttendance = async (
    classSessionId: string,
    payload: MarkAttendancePayload,
  ) => {
    await markAttendance.mutateAsync({ classSessionId, payload });
    toast.add({
      title: "Attendance saved",
      description: `${payload.attendances.length} attendance record(s) were saved.`,
      type: "success",
    });
  };

  const handleUpdateAttendance = async (
    record: AttendanceRecord,
    status: AttendanceStatus,
  ) => {
    try {
      await updateAttendance.mutateAsync({
        attendanceId: record.id,
        payload: { status },
      });
      toast.add({
        title: "Attendance updated",
        description: "The attendance record has been updated.",
        type: "success",
      });
    } catch (requestError) {
      toast.add({
        title: "Unable to update attendance",
        description: getApiErrorMessage(requestError, "Please try again."),
        type: "error",
      });
    }
  };

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#176b5b]">
          {workspaceLabels[mode]}
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          Attendance
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          {permissions.canMark
            ? "View session records, mark enrolled students, and correct attendance."
            : "Review attendance records for a class session or student."}
        </p>
      </header>

      {!isStudent && (
        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div>
            <h2 className="font-semibold text-slate-900">
              Session attendance
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Enter the class session UUID to load its attendance records.
            </p>
          </div>
          <form
            onSubmit={searchSession}
            className="flex max-w-2xl flex-col gap-2 sm:flex-row"
          >
            <Input
              value={sessionIdInput}
              onChange={(event) => setSessionIdInput(event.target.value)}
              placeholder="Class session UUID"
              aria-label="Class session UUID"
            />
            <Button type="submit" variant="outline">
              Load session
            </Button>
          </form>
          {sessionIdError && (
            <p role="alert" className="text-sm text-red-700">
              {sessionIdError}
            </p>
          )}

          {sessionQueryId && (
            <AttendanceRecordsTable
              records={sessionRecords}
              isPending={isSessionPending}
              errorMessage={
                isSessionError
                  ? getApiErrorMessage(
                      sessionError,
                      "Unable to load session attendance.",
                    )
                  : undefined
              }
              onRetry={() => void refetchSession()}
              canEdit={permissions.canEdit}
              isUpdatePending={updateAttendance.isPending}
              onUpdate={(record, status) =>
                void handleUpdateAttendance(record, status)
              }
            />
          )}

          {permissions.canMark && sessionQueryId && !isSessionPending && (
            <div className="space-y-4 border-t border-slate-100 pt-4">
              {areEnrollmentsPending ? (
                <div
                  aria-label="Loading enrolled students"
                  className="space-y-3"
                >
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-10 w-full max-w-lg rounded-lg" />
                </div>
              ) : areEnrollmentsError ? (
                <ErrorState
                  compact
                  title="Unable to load enrolled students"
                  message={getApiErrorMessage(
                    enrollmentsError,
                    "Unable to load enrolled students.",
                  )}
                  onRetry={() => void refetchEnrollments()}
                />
              ) : isSessionError ? null : (
                <>
                  <label
                    htmlFor="attendance-roster-section"
                    className="block max-w-lg space-y-1.5 text-sm font-medium text-slate-700"
                  >
                    <span>Section roster</span>
                    <SelectField
                      id="attendance-roster-section"
                      value={selectedSectionId}
                      options={Array.from(enrolledSections.entries()).map(
                        ([sectionId, label]) => ({
                          value: sectionId,
                          label,
                        }),
                      )}
                      placeholder="Select a section"
                      onValueChange={setSelectedSectionId}
                    />
                  </label>
                  {selectedSectionId && (
                    <MarkAttendanceForm
                      key={`${sessionQueryId}:${selectedSectionId}`}
                      classSessionId={sessionQueryId}
                      sectionId={selectedSectionId}
                      sectionName={selectedSectionName}
                      enrollments={markableEnrollments}
                      existingRecords={sessionRecords}
                      isPending={markAttendance.isPending}
                      onSubmit={handleMarkAttendance}
                    />
                  )}
                </>
              )}
            </div>
          )}
        </section>
      )}

      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div>
          <h2 className="font-semibold text-slate-900">Student history</h2>
          <p className="mt-1 text-sm text-slate-500">
            {isStudent
              ? "Your attendance history is loaded from your student profile."
              : "Enter a student profile UUID to review attendance history."}
          </p>
        </div>
        {!isStudent && (
          <form
            onSubmit={searchStudent}
            className="flex max-w-2xl flex-col gap-2 sm:flex-row"
          >
            <Input
              value={studentIdInput}
              onChange={(event) => setStudentIdInput(event.target.value)}
              placeholder="Student profile UUID"
              aria-label="Student profile UUID"
            />
            <Button type="submit" variant="outline">
              Load student
            </Button>
          </form>
        )}
        {studentIdError && (
          <p role="alert" className="text-sm text-red-700">
            {studentIdError}
          </p>
        )}
        {isStudent && areEnrollmentsPending ? (
          <div aria-label="Loading your attendance history" className="space-y-3">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-32 w-full rounded-xl" />
          </div>
        ) : isStudent && areEnrollmentsError ? (
          <ErrorState
            compact
            title="Unable to resolve your student profile"
            message={getApiErrorMessage(
              enrollmentsError,
              "Unable to resolve your student profile.",
            )}
            onRetry={() => void refetchEnrollments()}
          />
        ) : !resolvedStudentId ? (
          <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
            {isStudent
              ? "Your profile ID is not available from an enrollment yet, so attendance history cannot be queried."
              : "Enter a student profile UUID to load attendance."}
          </p>
        ) : (
          <AttendanceRecordsTable
            records={studentRecords}
            isPending={isStudentPending}
            errorMessage={
              isStudentError
                ? getApiErrorMessage(
                    studentError,
                    "Unable to load student attendance.",
                  )
                : undefined
            }
            onRetry={() => void refetchStudent()}
            canEdit={false}
            isUpdatePending={false}
            onUpdate={() => undefined}
          />
        )}
      </section>
    </section>
  );
}
