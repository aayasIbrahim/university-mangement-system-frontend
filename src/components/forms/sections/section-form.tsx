"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import type { Course, Section, Semester } from "@/types";
import type {
  CreateSectionPayload,
  UpdateSectionPayload,
} from "@/validations";
import { CreateSectionZodSchema } from "@/validations";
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

interface SectionFormProps {
  section?: Section;
  courses: Course[];
  semesters: Semester[];
  lookupsErrorMessage?: string;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (payload: CreateSectionPayload) => Promise<void>;
  onUpdate: (
    sectionId: string,
    payload: UpdateSectionPayload,
  ) => Promise<void>;
}

export function SectionForm({
  section,
  courses,
  semesters,
  lookupsErrorMessage,
  isPending,
  onOpenChange,
  onCreate,
  onUpdate,
}: SectionFormProps) {
  const [formError, setFormError] = useState("");
  const defaultValues: CreateSectionPayload = {
    sectionName: section?.sectionName ?? "",
    capacity: section?.capacity ?? 40,
    roomNumber: section?.roomNumber ?? "",
    courseId: section?.courseId ?? courses[0]?.id ?? "",
    semesterId: section?.semesterId ?? semesters[0]?.id ?? "",
    isActive: section?.isActive ?? true,
  };
  const form = useForm({
    defaultValues,
    validators: {
      onSubmit: CreateSectionZodSchema,
    },
    onSubmit: async ({ value }) => {
      setFormError("");
      try {
        if (section) {
          await onUpdate(section.id, value);
        } else {
          await onCreate(value);
        }
      } catch (error) {
        setFormError(
          getApiErrorMessage(
            error,
            section
              ? "Unable to update the section."
              : "Unable to create the section.",
          ),
        );
      }
    },
  });

  const hasCreateLookups = courses.length > 0 && semesters.length > 0;

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {section ? "Edit section" : "Create section"}
          </DialogTitle>
          <DialogDescription>
            Assign a course and semester, then configure the section capacity.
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
          <form.Field name="sectionName">
            {(field) => {
              const invalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={invalid}>
                  <FieldLabel htmlFor={field.name}>Section name</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    required
                    maxLength={20}
                    placeholder="A"
                  />
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <form.Field name="courseId">
            {(field) => {
              const invalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={invalid}>
                  <FieldLabel htmlFor={field.name}>Course</FieldLabel>
                  <select
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
                    required
                  >
                    <option value="">Select a course</option>
                    {courses.map((course) => (
                      <option key={course.id} value={course.id}>
                        {course.code} — {course.title}
                      </option>
                    ))}
                  </select>
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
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
          <div className="grid gap-4 sm:grid-cols-2">
            <form.Field name="capacity">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>Capacity</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="number"
                      min={1}
                      max={1000}
                      step={1}
                      value={field.state.value ?? ""}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(
                          event.target.value
                            ? Number(event.target.value)
                            : undefined,
                        )
                      }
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
                    <FieldLabel htmlFor={field.name}>Room number</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value ?? ""}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      maxLength={20}
                    />
                    {invalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
          </div>
          <form.Field name="isActive">
            {(field) => (
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={field.state.value ?? true}
                  onBlur={field.handleBlur}
                  onChange={(event) =>
                    field.handleChange(event.target.checked)
                  }
                  className="size-4 accent-[#176b5b]"
                />
                Section is active
              </label>
            )}
          </form.Field>
          {lookupsErrorMessage && !section && (
            <p role="alert" className="text-sm text-red-700">
              {lookupsErrorMessage}
            </p>
          )}
          {!hasCreateLookups && !lookupsErrorMessage && !section && (
            <p className="text-sm text-slate-500">
              Courses and semesters must be available before creating a section.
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
              disabled={isPending || (!section && !hasCreateLookups)}
              className="h-9 rounded-lg bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
            >
              {isPending
                ? "Saving…"
                : section
                  ? "Save changes"
                  : "Create section"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
