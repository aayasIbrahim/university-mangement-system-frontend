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
import {
  MultiSelectField,
  SelectField,
} from "@/components/ui/select-field";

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
                    <SelectField
                      id={field.name}
                      name={field.name}
                      value={field.state.value ?? CourseType.CORE}
                      options={Object.values(CourseType).map((type) => ({
                        value: type,
                        label: type.replaceAll("_", " "),
                      }))}
                      placeholder="Select a course type"
                      onValueChange={(value) => {
                        const selectedType = Object.values(CourseType).find(
                          (type) => type === value,
                        );
                        if (selectedType) field.handleChange(selectedType);
                      }}
                      onBlur={field.handleBlur}
                      invalid={invalid}
                    />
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
                  <SelectField
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    options={departments.map((department) => ({
                      value: department.id,
                      label: `${department.name} (${department.code})`,
                    }))}
                    placeholder="Select a department"
                    onValueChange={(value) => {
                      field.handleChange(value);
                      const nextProgram = programs.find(
                        (program) => program.departmentId === value,
                      );
                      form.setFieldValue("programId", nextProgram?.id ?? "");
                    }}
                    onBlur={field.handleBlur}
                    disabled={Boolean(course)}
                    invalid={invalid}
                    required
                  />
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
                        <SelectField
                          id={field.name}
                          name={field.name}
                          value={field.state.value}
                          options={departmentPrograms.map((program) => ({
                            value: program.id,
                            label: `${program.name} (${program.code})`,
                          }))}
                          placeholder="Select a program"
                          onValueChange={(value) => field.handleChange(value)}
                          onBlur={field.handleBlur}
                          disabled={
                            Boolean(course) || !departmentPrograms.length
                          }
                          invalid={invalid}
                          required
                        />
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
                  <SelectField
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    options={semesters.map((semester) => ({
                      value: semester.id,
                      label: `${semester.name} (${semester.code})`,
                    }))}
                    placeholder="Select a semester"
                    onValueChange={(value) => field.handleChange(value)}
                    onBlur={field.handleBlur}
                    invalid={invalid}
                    required
                  />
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
                  <MultiSelectField
                    id={field.name}
                    name={field.name}
                    value={field.state.value ?? []}
                    options={courseOptions.map((option) => ({
                      value: option.id,
                      label: `${option.code} — ${option.title}`,
                    }))}
                    placeholder="Select prerequisite courses"
                    onValueChange={(value) => field.handleChange(value)}
                    onBlur={field.handleBlur}
                    invalid={invalid}
                    description="Choose one or more courses that must be completed first."
                  />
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
