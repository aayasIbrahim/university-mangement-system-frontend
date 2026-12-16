"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import type { Course, Exam, Section } from "@/types";
import { ExamStatus, ExamType } from "@/types";
import type {
  CreateExamPayload,
  UpdateExamPayload,
} from "@/validations";
import { CreateExamZodSchema } from "@/validations";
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
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

interface ExamFormProps {
  exam?: Exam;
  sections: Section[];
  courses: Course[];
  lookupErrorMessage?: string;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (payload: CreateExamPayload) => Promise<void>;
  onUpdate: (examId: string, payload: UpdateExamPayload) => Promise<void>;
}

const dateInputValue = (value?: string) =>
  value ? new Date(value).toISOString().slice(0, 10) : "";

const getExamType = (value: string) =>
  Object.values(ExamType).find((type) => type === value) ?? ExamType.CLASS_TEST;

const getExamStatus = (value: string) =>
  Object.values(ExamStatus).find((status) => status === value) ??
  ExamStatus.SCHEDULED;

export function ExamForm({
  exam,
  sections,
  courses,
  lookupErrorMessage,
  isPending,
  onOpenChange,
  onCreate,
  onUpdate,
}: ExamFormProps) {
  const [formError, setFormError] = useState("");
  const courseNames = new Map(
    courses.map((course) => [course.id, `${course.code} — ${course.title}`]),
  );
  const defaultValues: CreateExamPayload = {
    title: exam?.title ?? "",
    type: exam?.type ?? ExamType.CLASS_TEST,
    status: exam?.status ?? ExamStatus.SCHEDULED,
    totalMarks: exam?.totalMarks ?? 100,
    weightage: exam?.weightage ?? 0,
    examDate: dateInputValue(exam?.examDate) || new Date().toISOString().slice(0, 10),
    startTime: exam?.startTime ?? "09:00",
    endTime: exam?.endTime ?? "10:00",
    roomNumber: exam?.roomNumber ?? "",
    sectionId: exam?.sectionId ?? sections[0]?.id ?? "",
    instructorId: exam?.instructorId ?? "",
  };
  const form = useForm({
    defaultValues,
    validators: { onSubmit: CreateExamZodSchema },
    onSubmit: async ({ value }) => {
      setFormError("");
      try {
        if (exam) await onUpdate(exam.id, value);
        else await onCreate(value);
      } catch (error) {
        setFormError(
          getApiErrorMessage(
            error,
            exam ? "Unable to update the exam." : "Unable to create the exam.",
          ),
        );
      }
    },
  });

  const hasSections = sections.length > 0;

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{exam ? "Edit exam" : "Schedule exam"}</DialogTitle>
          <DialogDescription>
            Set the exam schedule, section, and assigned instructor.
          </DialogDescription>
        </DialogHeader>
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            void form.handleSubmit();
          }}
          className="space-y-4"
        >
          <form.Field name="title">
            {(field) => {
              const invalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={invalid}>
                  <FieldLabel htmlFor={field.name}>Exam title</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    required
                    minLength={2}
                    maxLength={100}
                    placeholder="Midterm examination"
                  />
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <form.Field name="type">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>Exam type</FieldLabel>
                    <select
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(getExamType(event.target.value))
                      }
                      className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
                    >
                      {Object.values(ExamType).map((type) => (
                        <option key={type} value={type}>
                          {type.replaceAll("_", " ")}
                        </option>
                      ))}
                    </select>
                    {invalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
            <form.Field name="status">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>Status</FieldLabel>
                    <select
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(getExamStatus(event.target.value))
                      }
                      className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
                    >
                      {Object.values(ExamStatus).map((status) => (
                        <option key={status} value={status}>
                          {status.replaceAll("_", " ")}
                        </option>
                      ))}
                    </select>
                    {invalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
          </div>
          <form.Field name="sectionId">
            {(field) => {
              const invalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={invalid}>
                  <FieldLabel htmlFor={field.name}>Section</FieldLabel>
                  <select
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
                    required
                  >
                    <option value="">Select a section</option>
                    {sections.map((section) => (
                      <option key={section.id} value={section.id}>
                        {sectionNames(section, courseNames)}
                      </option>
                    ))}
                  </select>
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <form.Field name="instructorId">
            {(field) => {
              const invalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={invalid}>
                  <FieldLabel htmlFor={field.name}>
                    Instructor profile UUID
                  </FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    required
                    placeholder="Instructor profile ID"
                  />
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <form.Field name="examDate">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>Exam date</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="date"
                      value={
                        typeof field.state.value === "string"
                          ? field.state.value.slice(0, 10)
                          : dateInputValue(field.state.value.toISOString())
                      }
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      required
                    />
                    {invalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
            <form.Field name="roomNumber">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>Room</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value ?? ""}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      maxLength={15}
                      placeholder="Room number"
                    />
                    {invalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <form.Field name="startTime">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>Start time</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="time"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      required
                    />
                    {invalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
            <form.Field name="endTime">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>End time</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="time"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      required
                    />
                    {invalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <form.Field name="totalMarks">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>Total marks</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="number"
                      min={0.01}
                      max={1000}
                      step="any"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(Number(event.target.value))
                      }
                      required
                    />
                    {invalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
            <form.Field name="weightage">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>Weightage (%)</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="number"
                      min={0}
                      max={100}
                      step="any"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(Number(event.target.value))
                      }
                      required
                    />
                    {invalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
          </div>
          {lookupErrorMessage && !exam && (
            <p role="alert" className="text-sm text-red-700">
              {lookupErrorMessage}
            </p>
          )}
          {!hasSections && !lookupErrorMessage && !exam && (
            <p className="text-sm text-slate-500">
              Add a section before scheduling an exam.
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
              disabled={isPending || (!exam && !hasSections)}
              className="h-9 rounded-lg bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
            >
              {isPending ? "Saving…" : exam ? "Save changes" : "Schedule exam"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function sectionNames(
  section: Section,
  courseNames: ReadonlyMap<string, string>,
) {
  const course = courseNames.get(section.courseId) ?? section.courseId;
  return `${course} · Section ${section.sectionName}`;
}
