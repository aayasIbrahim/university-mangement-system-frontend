"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import type { Course, Department, Program, Semester } from "@/types";
import { CourseType } from "@/types";
import type {
  CreateCoursePayload,
  UpdateCoursePayload,
} from "@/validations";
import { CreateCourseZodSchema } from "@/validations";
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

interface CourseFormProps {
  course?: Course;
  courses: Course[];
  departments: Department[];
  programs: Program[];
  semesters: Semester[];
  lookupsErrorMessage?: string;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (payload: CreateCoursePayload) => Promise<void>;
  onUpdate: (courseId: string, payload: UpdateCoursePayload) => Promise<void>;
}

export function CourseForm({
  course,
  courses,
  departments,
  programs,
  semesters,
  lookupsErrorMessage,
  isPending,
  onOpenChange,
  onCreate,
  onUpdate,
}: CourseFormProps) {
  const [formError, setFormError] = useState("");
  const initialDepartmentId =
    course?.departmentId ?? departments[0]?.id ?? "";
  const defaultValues: CreateCoursePayload = {
    code: course?.code ?? "",
    title: course?.title ?? "",
    credits: course?.credits ?? 3,
    type: course?.type ?? CourseType.CORE,
    departmentId: initialDepartmentId,
    programId:
      course?.programId ??
      programs.find(
        (program) => program.departmentId === initialDepartmentId,
      )?.id ??
      "",
    semesterId: course?.semesterId ?? semesters[0]?.id ?? "",
    prerequisites: course?.prerequisites ?? [],
  };
  const form = useForm({
    defaultValues,
    validators: {
      onSubmit: CreateCourseZodSchema,
    },
    onSubmit: async ({ value }) => {
      setFormError("");
      try {
        if (course) {
          await onUpdate(course.id, {
            code: value.code,
            title: value.title,
            credits: value.credits,
            type: value.type,
            semesterId: value.semesterId,
            prerequisites: value.prerequisites,
          });
        } else {
          await onCreate(value);
        }
      } catch (error) {
        setFormError(
          getApiErrorMessage(
            error,
            course ? "Unable to update the course." : "Unable to create the course.",
          ),
        );
      }
    },
  });

  const hasCreateLookups =
    departments.length > 0 && programs.length > 0 && semesters.length > 0;

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{course ? "Edit course" : "Create course"}</DialogTitle>
          <DialogDescription>
            {course
              ? "Update course details, semester, and prerequisites."
              : "Enter course details and assign its department, program, and semester."}
          </DialogDescription>
        </DialogHeader>
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            void form.handleSubmit();
          }}
          className="max-h-[70vh] space-y-4 overflow-y-auto px-1"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <form.Field name="code">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>Course code</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      required
                      minLength={3}
                      maxLength={20}
                    />
                    {invalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
            <form.Field name="title">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>Course title</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      required
                      minLength={3}
                      maxLength={150}
                    />
                    {invalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
            <form.Field name="credits">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>Credits</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="number"
                      min={0.1}
                      max={6}
                      step="0.1"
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
            <form.Field name="type">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>Course type</FieldLabel>
                    <select
                      id={field.name}
                      name={field.name}
                      value={field.state.value ?? CourseType.CORE}
                      onBlur={field.handleBlur}
                      onChange={(event) => {
                        const selectedType = Object.values(CourseType).find(
                          (type) => type === event.target.value,
                        );
                        if (selectedType) field.handleChange(selectedType);
                      }}
                      className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
                    >
                      {Object.values(CourseType).map((type) => (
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
          </div>
          <form.Field name="departmentId">
            {(field) => {
              const invalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={invalid}>
                  <FieldLabel htmlFor={field.name}>Department</FieldLabel>
                  <select
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    disabled={Boolean(course)}
                    onBlur={field.handleBlur}
                    onChange={(event) => {
                      field.handleChange(event.target.value);
                      const nextProgram = programs.find(
                        (program) =>
                          program.departmentId === event.target.value,
                      );
                      form.setFieldValue("programId", nextProgram?.id ?? "");
                    }}
                    className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm disabled:opacity-60"
                    required
                  >
                    <option value="">Select a department</option>
                    {departments.map((department) => (
                      <option key={department.id} value={department.id}>
                        {department.name} ({department.code})
                      </option>
                    ))}
                  </select>
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <form.Subscribe selector={(state) => state.values.departmentId}>
            {(departmentId) => {
              const departmentPrograms = programs.filter(
                (program) => program.departmentId === departmentId,
              );
              return (
                <form.Field name="programId">
                  {(field) => {
                    const invalid =
                      field.state.meta.isTouched && !field.state.meta.isValid;
                    return (
                      <Field data-invalid={invalid}>
                        <FieldLabel htmlFor={field.name}>Program</FieldLabel>
                        <select
                          id={field.name}
                          name={field.name}
                          value={field.state.value}
                          disabled={Boolean(course) || !departmentPrograms.length}
                          onBlur={field.handleBlur}
                          onChange={(event) =>
                            field.handleChange(event.target.value)
                          }
                          className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm disabled:opacity-60"
                          required
                        >
                          <option value="">Select a program</option>
                          {departmentPrograms.map((program) => (
                            <option key={program.id} value={program.id}>
                              {program.name} ({program.code})
                            </option>
                          ))}
                        </select>
                        {invalid && (
                          <FieldError errors={field.state.meta.errors} />
                        )}
                      </Field>
                    );
                  }}
                </form.Field>
              );
            }}
          </form.Subscribe>
          <form.Field name="semesterId">
            {(field) => {
              const invalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={invalid}>
                  <FieldLabel htmlFor={field.name}>Semester</FieldLabel>
                  <select
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
                    required
                  >
                    <option value="">Select a semester</option>
                    {semesters.map((semester) => (
                      <option key={semester.id} value={semester.id}>
                        {semester.name} ({semester.code})
                      </option>
                    ))}
                  </select>
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <form.Field name="prerequisites">
            {(field) => {
              const invalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              const courseOptions = courses.filter(
                (option) => option.id !== course?.id,
              );
              return (
                <Field data-invalid={invalid}>
                  <FieldLabel htmlFor={field.name}>
                    Prerequisite courses (optional)
                  </FieldLabel>
                  <select
                    id={field.name}
                    name={field.name}
                    multiple
                    value={field.state.value ?? []}
                    onBlur={field.handleBlur}
                    onChange={(event) =>
                      field.handleChange(
                        Array.from(
                          event.target.selectedOptions,
                          (option) => option.value,
                        ),
                      )
                    }
                    className="min-h-28 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
                  >
                    {courseOptions.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.code} — {option.title}
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-slate-500">
                    Hold Ctrl (Windows) or Command (Mac) to select multiple.
                  </p>
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          {lookupsErrorMessage && !course && (
            <p role="alert" className="text-sm text-red-700">
              {lookupsErrorMessage}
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
              disabled={isPending || (!course && !hasCreateLookups)}
              className="h-9 rounded-lg bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
            >
              {isPending ? "Saving…" : course ? "Save changes" : "Create course"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
