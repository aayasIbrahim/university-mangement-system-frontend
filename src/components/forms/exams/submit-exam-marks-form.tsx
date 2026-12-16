"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import type { CourseEnrollment, Exam, ExamMark } from "@/types";
import type { SubmitExamMarksPayload } from "@/validations";
import { SubmitExamMarksZodSchema } from "@/validations";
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
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

interface SubmitExamMarksFormProps {
  exam: Exam;
  enrollments: CourseEnrollment[];
  existingMarks: ExamMark[];
  isLoading: boolean;
  loadErrorMessage?: string;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (
    examId: string,
    payload: SubmitExamMarksPayload,
  ) => Promise<void>;
}

interface ExamMarksFormValues {
  marks: Array<{
    studentId: string;
    obtainedMarks: number;
    isAbsent: boolean;
    remarks: string;
  }>;
}

function studentLabel(enrollment: CourseEnrollment, marksByStudent: Map<string, ExamMark>) {
  const name = [
    enrollment.student?.user?.firstName,
    enrollment.student?.user?.lastName,
  ]
    .filter(Boolean)
    .join(" ");
  const markName = [
    marksByStudent.get(enrollment.studentId)?.student?.user?.firstName,
    marksByStudent.get(enrollment.studentId)?.student?.user?.lastName,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    name ||
    markName ||
    enrollment.student?.studentIdNo ||
    marksByStudent.get(enrollment.studentId)?.student?.user?.email ||
    enrollment.studentId
  );
}

export function SubmitExamMarksForm({
  exam,
  enrollments,
  existingMarks,
  isLoading,
  loadErrorMessage,
  isPending,
  onOpenChange,
  onSubmit,
}: SubmitExamMarksFormProps) {
  const [formError, setFormError] = useState("");
  const students = enrollments.filter(
    (enrollment) =>
      enrollment.sectionId === exam.sectionId &&
      (enrollment.status === undefined || enrollment.status === "ENROLLED"),
  );
  const marksByStudent = new Map(
    existingMarks.map((mark) => [mark.studentId, mark]),
  );
  const defaultValues: ExamMarksFormValues = {
    marks: students.map((enrollment) => {
      const existing = marksByStudent.get(enrollment.studentId);
      return {
        studentId: enrollment.studentId,
        obtainedMarks: existing?.obtainedMarks ?? 0,
        isAbsent: existing?.isAbsent ?? false,
        remarks: existing?.remarks ?? "",
      };
    }),
  };
  const form = useForm({
    defaultValues,
    validators: { onSubmit: SubmitExamMarksZodSchema },
    onSubmit: async ({ value }) => {
      setFormError("");
      const overLimit = value.marks.find(
        (mark) => mark.obtainedMarks > exam.totalMarks,
      );
      if (overLimit) {
        setFormError(
          `Obtained marks cannot exceed ${exam.totalMarks} for this exam.`,
        );
        return;
      }

      try {
        await onSubmit(exam.id, {
          marks: value.marks.map((mark) => ({
            studentId: mark.studentId,
            obtainedMarks: mark.isAbsent ? 0 : mark.obtainedMarks,
            isAbsent: mark.isAbsent,
            ...(mark.remarks.trim() ? { remarks: mark.remarks.trim() } : {}),
          })),
        });
      } catch (error) {
        setFormError(getApiErrorMessage(error, "Unable to submit exam marks."));
      }
    },
  });

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Submit exam marks</DialogTitle>
          <DialogDescription>
            {exam.title} · Maximum {exam.totalMarks} marks. Existing scores are
            prefilled and can be revised until the exam is published.
          </DialogDescription>
        </DialogHeader>
          {isLoading ? (
            <p className="text-sm text-slate-500">
              Loading enrolled students and existing marks…
            </p>
          ) : loadErrorMessage ? (
            <p role="alert" className="text-sm text-red-700">
              {loadErrorMessage}
            </p>
          ) : students.length === 0 ? (
          <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
            No enrolled students were found for this exam section.
          </p>
        ) : (
          <form
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              void form.handleSubmit();
            }}
            className="space-y-4"
          >
            <div className="space-y-3">
              {students.map((enrollment, index) => (
                <div
                  key={enrollment.studentId}
                  className="grid gap-3 rounded-xl border border-slate-200 p-3 sm:grid-cols-[minmax(0,1fr)_120px_100px_minmax(0,1fr)] sm:items-center"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-900">
                      {studentLabel(enrollment, marksByStudent)}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {enrollment.studentId}
                    </p>
                  </div>
                  <form.Field name={`marks[${index}].obtainedMarks`}>
                    {(field) => (
                      <Field>
                        <FieldLabel
                          htmlFor={field.name}
                          className="sr-only"
                        >
                          Obtained marks
                        </FieldLabel>
                        <Input
                          id={field.name}
                          name={field.name}
                          type="number"
                          min={0}
                          max={exam.totalMarks}
                          step="any"
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(event) =>
                            field.handleChange(Number(event.target.value))
                          }
                          aria-label={`Obtained marks for ${studentLabel(enrollment, marksByStudent)}`}
                        />
                      </Field>
                    )}
                  </form.Field>
                  <form.Field name={`marks[${index}].isAbsent`}>
                    {(field) => (
                      <label className="flex items-center gap-2 text-sm text-slate-700">
                        <input
                          type="checkbox"
                          checked={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(event) =>
                            field.handleChange(event.target.checked)
                          }
                          className="size-4 accent-[#176b5b]"
                        />
                        Absent
                      </label>
                    )}
                  </form.Field>
                  <form.Field name={`marks[${index}].remarks`}>
                    {(field) => (
                      <Input
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(event) =>
                          field.handleChange(event.target.value)
                        }
                        maxLength={255}
                        placeholder="Optional remarks"
                        aria-label={`Remarks for ${studentLabel(enrollment, marksByStudent)}`}
                      />
                    )}
                  </form.Field>
                </div>
              ))}
            </div>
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
                {isPending ? "Submitting…" : "Submit marks"}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
