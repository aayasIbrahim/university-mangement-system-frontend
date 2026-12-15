"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import type { Semester } from "@/types";
import type {
  CreateSemesterPayload,
  UpdateSemesterPayload,
} from "@/validations";
import { CreateSemesterZodSchema } from "@/validations";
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

interface SemesterFormProps {
  semester?: Semester;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (payload: CreateSemesterPayload) => Promise<void>;
  onUpdate: (
    semesterId: string,
    payload: UpdateSemesterPayload,
  ) => Promise<void>;
}

const toDateInputValue = (value?: string) =>
  value ? new Date(value).toISOString().slice(0, 10) : "";

const toDateTimeValue = (value: string) =>
  value ? `${value}T00:00:00.000Z` : "";

export function SemesterForm({
  semester,
  isPending,
  onOpenChange,
  onCreate,
  onUpdate,
}: SemesterFormProps) {
  const [formError, setFormError] = useState("");
  const defaultValues: CreateSemesterPayload = {
    name: semester?.name ?? "",
    code: semester?.code ?? "",
    startDate: semester?.startDate ?? new Date().toISOString(),
    endDate:
      semester?.endDate ??
      new Date(Date.now() + 120 * 24 * 60 * 60 * 1000).toISOString(),
    isCurrent: semester?.isCurrent ?? false,
    isActive: semester?.isActive ?? true,
  };
  const form = useForm({
    defaultValues,
    validators: {
      onSubmit: CreateSemesterZodSchema,
    },
    onSubmit: async ({ value }) => {
      setFormError("");
      try {
        if (semester) {
          await onUpdate(semester.id, value);
        } else {
          await onCreate(value);
        }
      } catch (error) {
        setFormError(
          getApiErrorMessage(
            error,
            semester
              ? "Unable to update the semester."
              : "Unable to create the semester.",
          ),
        );
      }
    },
  });

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {semester ? "Edit semester" : "Create semester"}
          </DialogTitle>
          <DialogDescription>
            Set the semester dates and current/active status.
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
          <form.Field name="name">
            {(field) => {
              const invalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={invalid}>
                  <FieldLabel htmlFor={field.name}>Semester name</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    required
                    minLength={3}
                    maxLength={30}
                  />
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <form.Field name="code">
            {(field) => {
              const invalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={invalid}>
                  <FieldLabel htmlFor={field.name}>Semester code</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    required
                    minLength={2}
                    maxLength={10}
                  />
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <form.Field name="startDate">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>Start date</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="date"
                      value={toDateInputValue(field.state.value)}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(toDateTimeValue(event.target.value))
                      }
                      required
                    />
                    {invalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
            <form.Field name="endDate">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>End date</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="date"
                      value={toDateInputValue(field.state.value)}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(toDateTimeValue(event.target.value))
                      }
                      required
                    />
                    {invalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
          </div>
          <form.Field name="isCurrent">
            {(field) => (
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={field.state.value ?? false}
                  onBlur={field.handleBlur}
                  onChange={(event) => {
                    field.handleChange(event.target.checked);
                    if (event.target.checked) {
                      form.setFieldValue("isActive", true);
                    }
                  }}
                  className="size-4 accent-[#176b5b]"
                />
                This is the current semester
              </label>
            )}
          </form.Field>
          <form.Subscribe selector={(state) => state.values.isCurrent}>
            {(isCurrent) => (
              <form.Field name="isActive">
                {(field) => (
                  <label className="flex items-center gap-2 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={field.state.value ?? true}
                      disabled={isCurrent}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(event.target.checked)
                      }
                      className="size-4 accent-[#176b5b]"
                    />
                    Semester is active
                  </label>
                )}
              </form.Field>
            )}
          </form.Subscribe>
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
              {isPending ? "Saving…" : semester ? "Save changes" : "Create semester"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
