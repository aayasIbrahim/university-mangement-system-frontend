"use client";

import { useState } from "react";
import type { CourseEnrollment, Section } from "@/types";
import {
  EnrollInCourseZodSchema,
  UpdateEnrollmentMarksZodSchema,
  type EnrollInCoursePayload,
} from "@/validations";
import { getApiErrorMessage } from "@/lib/api-error";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export interface EnrollmentStudentOption {
  id: string;
  name: string;
  studentIdNo?: string;
  email?: string;
}

interface EnrollCourseFormProps {
  sections: Section[];
  sectionLabels: ReadonlyMap<string, string>;
  canSelectStudent: boolean;
  batchOptions: Array<{ id: string; name: string }>;
  selectedBatchId: string;
  students: EnrollmentStudentOption[];
  studentsPending: boolean;
  studentsErrorMessage?: string;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onBatchChange: (batchId: string) => void;
  onSubmit: (payload: EnrollInCoursePayload) => Promise<void>;
}

export function EnrollCourseForm({
  sections,
  sectionLabels,
  canSelectStudent,
  batchOptions,
  selectedBatchId,
  students,
  studentsPending,
  studentsErrorMessage,
  isPending,
  onOpenChange,
  onBatchChange,
  onSubmit,
}: EnrollCourseFormProps) {
  const [sectionId, setSectionId] = useState("");
  const [studentId, setStudentId] = useState("");
  const [formError, setFormError] = useState("");

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");
    const parsed = EnrollInCourseZodSchema.safeParse({
      sectionId,
      ...(canSelectStudent && studentId ? { studentId } : {}),
    });

    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Select a valid section.");
      return;
    }

    try {
      await onSubmit(parsed.data);
    } catch (error) {
      setFormError(getApiErrorMessage(error, "Unable to enroll in the section."));
    }
  };

  const activeSections = sections.filter((section) => section.isActive !== false);

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Enroll in a section</DialogTitle>
          <DialogDescription>
            Choose an active section. Enrollment limits and duplicate
            registrations are checked by the server.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          {canSelectStudent && (
            <>
              <label className="block space-y-1.5 text-sm font-medium text-slate-700">
                <span>Batch</span>
                <select
                  value={selectedBatchId}
                  onChange={(event) => {
                    setStudentId("");
                    onBatchChange(event.target.value);
                  }}
                  className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
                  required
                >
                  <option value="">Select a batch</option>
                  {batchOptions.map((batch) => (
                    <option key={batch.id} value={batch.id}>
                      {batch.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1.5 text-sm font-medium text-slate-700">
                <span>Student</span>
                <select
                  value={studentId}
                  onChange={(event) => setStudentId(event.target.value)}
                  disabled={!selectedBatchId || studentsPending}
                  className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm disabled:bg-slate-100"
                  required
                >
                  <option value="">
                    {studentsPending ? "Loading students…" : "Select a student"}
                  </option>
                  {students.map((student) => (
                    <option key={student.id} value={student.id}>
                      {student.name}
                      {student.studentIdNo ? ` · ${student.studentIdNo}` : ""}
                    </option>
                  ))}
                </select>
              </label>
              {studentsErrorMessage && (
                <p role="alert" className="text-sm text-red-700">
                  {studentsErrorMessage}
                </p>
              )}
              {selectedBatchId && !studentsPending && students.length === 0 && (
                <p className="text-sm text-slate-500">
                  No students are available in this batch.
                </p>
              )}
            </>
          )}
          <label className="block space-y-1.5 text-sm font-medium text-slate-700">
            <span>Course section</span>
            <select
              value={sectionId}
              onChange={(event) => setSectionId(event.target.value)}
              className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
              required
            >
              <option value="">Select a section</option>
              {activeSections.map((section) => (
                <option key={section.id} value={section.id}>
                  {sectionLabels.get(section.id) ?? section.sectionName}
                </option>
              ))}
            </select>
          </label>
          {activeSections.length === 0 && (
            <p className="text-sm text-slate-500">
              No active sections are available for enrollment.
            </p>
          )}
          {formError && (
            <p role="alert" className="text-sm text-red-700">
              {formError}
            </p>
          )}
          <DialogFooter>
            <Button
              type="submit"
              disabled={
                isPending ||
                activeSections.length === 0 ||
                (canSelectStudent &&
                  (!selectedBatchId || !studentId || studentsPending))
              }
              className="h-9 rounded-lg bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
            >
              {isPending ? "Enrolling…" : "Enroll"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function UpdateEnrollmentMarksForm({
  enrollment,
  isPending,
  onOpenChange,
  onSubmit,
}: {
  enrollment: CourseEnrollment;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (
    enrollmentId: string,
    payload: {
      classTestsMark?: number;
      midTermMark?: number;
      finalExamMark?: number;
      attendanceMark?: number;
    },
  ) => Promise<void>;
}) {
  const [values, setValues] = useState({
    classTestsMark: enrollment.classTestsMark?.toString() ?? "",
    midTermMark: enrollment.midTermMark?.toString() ?? "",
    finalExamMark: enrollment.finalExamMark?.toString() ?? "",
    attendanceMark: enrollment.attendanceMark?.toString() ?? "",
  });
  const [formError, setFormError] = useState("");

  const setMark = (key: keyof typeof values, value: string) =>
    setValues((current) => ({ ...current, [key]: value }));

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");
    const payload = Object.fromEntries(
      Object.entries(values)
        .filter(([, value]) => value.trim() !== "")
        .map(([key, value]) => [key, Number(value)]),
    );
    const parsed = UpdateEnrollmentMarksZodSchema.safeParse(payload);

    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Enter a valid mark.");
      return;
    }

    try {
      await onSubmit(enrollment.id, parsed.data);
    } catch (error) {
      setFormError(getApiErrorMessage(error, "Unable to update marks."));
    }
  };

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Update enrollment marks</DialogTitle>
          <DialogDescription>
            Enter one or more assessment marks between 0 and 100.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          {(
            [
              ["classTestsMark", "Class tests"],
              ["midTermMark", "Midterm"],
              ["finalExamMark", "Final exam"],
              ["attendanceMark", "Attendance"],
            ] as const
          ).map(([key, label]) => (
            <label
              key={key}
              className="block space-y-1.5 text-sm font-medium text-slate-700"
            >
              <span>{label}</span>
              <input
                type="number"
                min={0}
                max={100}
                step="any"
                value={values[key]}
                onChange={(event) => setMark(key, event.target.value)}
                className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
              />
            </label>
          ))}
          {formError && (
            <p role="alert" className="text-sm text-red-700">
              {formError}
            </p>
          )}
          <DialogFooter>
            <Button
              type="submit"
              disabled={isPending}
              className="h-9 rounded-lg bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
            >
              {isPending ? "Saving…" : "Save marks"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
