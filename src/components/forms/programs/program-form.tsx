"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import type { Department, Program } from "@/types";
import { ProgramType } from "@/types";
import type {
  CreateProgramPayload,
  UpdateProgramPayload,
} from "@/validations";
import { CreateProgramZodSchema } from "@/validations";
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
import { Textarea } from "@/components/ui/textarea";

interface ProgramFormProps {
  program?: Program;
  departments: Department[];
  departmentsErrorMessage?: string;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (payload: CreateProgramPayload) => Promise<void>;
  onUpdate: (
    programId: string,
    payload: UpdateProgramPayload,
  ) => Promise<void>;
}

export function ProgramForm({
  program,
  departments,
  departmentsErrorMessage,
  isPending,
  onOpenChange,
  onCreate,
  onUpdate,
}: ProgramFormProps) {
  const [formError, setFormError] = useState("");
  const defaultValues: CreateProgramPayload = {
    name: program?.name ?? "",
    code: program?.code ?? "",
    degree: program?.degree ?? undefined,
    durationYears: program?.durationYears ?? undefined,
    description: program?.description ?? undefined,
    totalCredits: program?.totalCredits ?? 120,
    type: program?.type ?? ProgramType.UNDERGRADUATE,
    isActive: program?.isActive ?? true,
    departmentId: program?.departmentId ?? departments[0]?.id ?? "",
  };
  const form = useForm({
    defaultValues,
    validators: {
      onSubmit: CreateProgramZodSchema,
    },
    onSubmit: async ({ value }) => {
      setFormError("");
      try {
        if (program) {
          await onUpdate(program.id, {
            name: value.name,
            code: value.code,
            degree: value.degree,
            durationYears: value.durationYears,
            description: value.description,
            totalCredits: value.totalCredits,
            type: value.type,
            isActive: value.isActive,
          });
        } else {
          await onCreate(value);
        }
      } catch (error) {
        setFormError(
          getApiErrorMessage(
            error,
            program ? "Unable to update the program." : "Unable to create the program.",
          ),
        );
      }
    },
  });

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{program ? "Edit program" : "Create program"}</DialogTitle>
          <DialogDescription>
            {program
              ? "Update the program details."
              : "Enter the program information and choose its department."}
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
          <form.Field name="name">
            {(field) => {
              const invalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={invalid}>
                  <FieldLabel htmlFor={field.name}>Program name</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    required
                    minLength={2}
                    maxLength={150}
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
                  <FieldLabel htmlFor={field.name}>Program code</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    required
                    minLength={2}
                    maxLength={20}
                  />
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          {!program && (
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
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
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
          )}
          {departmentsErrorMessage && !program && (
            <p role="alert" className="text-sm text-red-700">
              {departmentsErrorMessage}
            </p>
          )}
          {!departments.length && !program && !departmentsErrorMessage && (
            <p className="text-sm text-slate-500">
              No departments are available for this program.
            </p>
          )}
          <form.Field name="degree">
            {(field) => {
              const invalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={invalid}>
                  <FieldLabel htmlFor={field.name}>Degree</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value ?? ""}
                    onBlur={field.handleBlur}
                    onChange={(event) =>
                      field.handleChange(event.target.value || undefined)
                    }
                    maxLength={80}
                  />
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <form.Field name="durationYears">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>Duration (years)</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="number"
                      min={1}
                      max={10}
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
            <form.Field name="totalCredits">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>Total credits</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="number"
                      min={1}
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
          </div>
          <form.Field name="type">
            {(field) => {
              const invalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={invalid}>
                  <FieldLabel htmlFor={field.name}>Program type</FieldLabel>
                  <select
                    id={field.name}
                    name={field.name}
                    value={field.state.value ?? ProgramType.UNDERGRADUATE}
                    onBlur={field.handleBlur}
                    onChange={(event) => {
                      const selectedType = Object.values(ProgramType).find(
                        (type) => type === event.target.value,
                      );
                      if (selectedType) field.handleChange(selectedType);
                    }}
                    className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
                  >
                    {Object.values(ProgramType).map((type) => (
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
          <form.Field name="description">
            {(field) => {
              const invalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={invalid}>
                  <FieldLabel htmlFor={field.name}>Description</FieldLabel>
                  <Textarea
                    id={field.name}
                    name={field.name}
                    value={field.state.value ?? ""}
                    onBlur={field.handleBlur}
                    onChange={(event) =>
                      field.handleChange(event.target.value || undefined)
                    }
                    maxLength={5000}
                  />
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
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
                Program is active
              </label>
            )}
          </form.Field>
          {formError && (
            <p role="alert" className="text-sm text-red-700">
              {formError}
            </p>
          )}
          <DialogFooter>
            <Button
              type="submit"
              disabled={
                isPending || (!program && departments.length === 0)
              }
              className="h-9 rounded-lg bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
            >
              {isPending
                ? "Saving…"
                : program
                  ? "Save changes"
                  : "Create program"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
