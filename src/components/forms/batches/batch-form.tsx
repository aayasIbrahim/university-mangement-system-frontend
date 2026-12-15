"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import type { Batch, Program } from "@/types";
import { BatchShift, BatchStatus } from "@/types";
import type {
  CreateBatchPayload,
  UpdateBatchPayload,
} from "@/validations";
import { CreateBatchZodSchema } from "@/validations";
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

interface BatchFormProps {
  batch?: Batch;
  programs: Program[];
  programsErrorMessage?: string;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (payload: CreateBatchPayload) => Promise<void>;
  onUpdate: (batchId: string, payload: UpdateBatchPayload) => Promise<void>;
}

const toDateInputValue = (value?: string | null) =>
  value ? new Date(value).toISOString().slice(0, 10) : "";

const toDateTimeValue = (value: string) =>
  value ? `${value}T00:00:00.000Z` : undefined;

export function BatchForm({
  batch,
  programs,
  programsErrorMessage,
  isPending,
  onOpenChange,
  onCreate,
  onUpdate,
}: BatchFormProps) {
  const [formError, setFormError] = useState("");
  const defaultValues: CreateBatchPayload = {
    name: batch?.name ?? "",
    code: batch?.code ?? "",
    programId: batch?.programId ?? programs[0]?.id ?? "",
    admissionYear: batch?.admissionYear ?? new Date().getFullYear(),
    session: batch?.session ?? undefined,
    shift: batch?.shift ?? BatchShift.MORNING,
    startDate: batch?.startDate ?? new Date().toISOString(),
    endDate: batch?.endDate ?? undefined,
    expectedGraduation: batch?.expectedGraduation ?? undefined,
    capacity: batch?.capacity ?? 60,
    currentSemester: batch?.currentSemester ?? 1,
    status: batch?.status ?? BatchStatus.UPCOMING,
    isActive:
      batch?.status === BatchStatus.ARCHIVED ||
      batch?.status === BatchStatus.GRADUATED
        ? false
        : (batch?.isActive ?? true),
  };
  const form = useForm({
    defaultValues,
    validators: {
      onSubmit: CreateBatchZodSchema,
    },
    onSubmit: async ({ value }) => {
      setFormError("");
      try {
        if (batch) {
          await onUpdate(batch.id, value);
        } else {
          await onCreate(value);
        }
      } catch (error) {
        setFormError(
          getApiErrorMessage(
            error,
            batch ? "Unable to update the batch." : "Unable to create the batch.",
          ),
        );
      }
    },
  });
  const studentCount = batch?._count?.students ?? 0;
  const statusOptions = Object.values(BatchStatus).filter(
    (status) =>
      status !== BatchStatus.GRADUATED ||
      !batch ||
      status === batch.status,
  );

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{batch ? "Edit batch" : "Create batch"}</DialogTitle>
          <DialogDescription>
            {batch
              ? "Update batch details and academic status."
              : "Create a student batch and configure its academic schedule."}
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
            <form.Field name="name">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>Batch name</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      required
                      minLength={2}
                      maxLength={50}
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
                    <FieldLabel htmlFor={field.name}>Batch code</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      required
                      minLength={2}
                      maxLength={30}
                    />
                    {invalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
          </div>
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
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    disabled={
                      programs.length === 0 ||
                      Boolean(batch && studentCount > 0)
                    }
                    className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm disabled:opacity-60"
                    required
                  >
                    <option value="">Select a program</option>
                    {programs.map((program) => (
                      <option key={program.id} value={program.id}>
                        {program.name} ({program.code})
                      </option>
                    ))}
                  </select>
                  {batch && studentCount > 0 && (
                    <p className="text-xs text-slate-500">
                      The program cannot be changed while students are assigned.
                    </p>
                  )}
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          {programsErrorMessage && (
            <p role="alert" className="text-sm text-red-700">
              {programsErrorMessage}
            </p>
          )}
          {!programs.length && !programsErrorMessage && (
            <p className="text-sm text-slate-500">
              No programs are available for this batch.
            </p>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <form.Field name="admissionYear">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>Admission year</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="number"
                      min={1900}
                      max={new Date().getFullYear() + 5}
                      step={1}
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
            <form.Field name="session">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>Session</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value ?? ""}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(event.target.value || null)
                      }
                      maxLength={30}
                    />
                    {invalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
            <form.Field name="shift">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>Shift</FieldLabel>
                    <select
                      id={field.name}
                      name={field.name}
                      value={field.state.value ?? BatchShift.MORNING}
                      onBlur={field.handleBlur}
                      onChange={(event) => {
                        const shift = Object.values(BatchShift).find(
                          (option) => option === event.target.value,
                        );
                        if (shift) field.handleChange(shift);
                      }}
                      className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
                    >
                      {Object.values(BatchShift).map((shift) => (
                        <option key={shift} value={shift}>
                          {shift}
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
                      value={field.state.value ?? BatchStatus.UPCOMING}
                      disabled={batch?.status === BatchStatus.GRADUATED}
                      onBlur={field.handleBlur}
                      onChange={(event) => {
                        const status = statusOptions.find(
                          (option) => option === event.target.value,
                        );
                        if (!status) return;
                        field.handleChange(status);
                        if (
                          status === BatchStatus.ARCHIVED ||
                          status === BatchStatus.GRADUATED
                        ) {
                          form.setFieldValue("isActive", false);
                        }
                      }}
                      className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm disabled:opacity-60"
                    >
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                    {invalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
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
                      onChange={(event) => {
                        const dateTime = toDateTimeValue(event.target.value);
                        field.handleChange(dateTime ?? "");
                      }}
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
                        field.handleChange(toDateTimeValue(event.target.value) ?? null)
                      }
                    />
                    {invalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
            <form.Field name="expectedGraduation">
              {(field) => {
                const invalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={invalid}>
                    <FieldLabel htmlFor={field.name}>
                      Expected graduation
                    </FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="date"
                      value={toDateInputValue(field.state.value)}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(toDateTimeValue(event.target.value) ?? null)
                      }
                    />
                    {invalid && <FieldError errors={field.state.meta.errors} />}
                  </Field>
                );
              }}
            </form.Field>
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
                      min={Math.max(1, studentCount)}
                      max={2000}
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
            <form.Subscribe
              selector={(state) => state.values.programId}
            >
              {(programId) => {
                const selectedProgram = programs.find(
                  (program) => program.id === programId,
                );
                const maxSemesters =
                  (selectedProgram?.durationYears ?? 4) * 2;
                return (
                  <form.Field name="currentSemester">
                    {(field) => {
                      const invalid =
                        field.state.meta.isTouched && !field.state.meta.isValid;
                      return (
                        <Field data-invalid={invalid}>
                          <FieldLabel htmlFor={field.name}>
                            Current semester
                          </FieldLabel>
                          <Input
                            id={field.name}
                            name={field.name}
                            type="number"
                            min={1}
                            max={maxSemesters}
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
          </div>
          <form.Subscribe selector={(state) => state.values.status}>
            {(status) => (
              <form.Field name="isActive">
                {(field) => (
                  <label className="flex items-center gap-2 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={field.state.value ?? true}
                      disabled={
                        status === BatchStatus.ARCHIVED ||
                        status === BatchStatus.GRADUATED
                      }
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(event.target.checked)
                      }
                      className="size-4 accent-[#176b5b]"
                    />
                    Batch is active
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
              disabled={isPending || (!batch && programs.length === 0)}
              className="h-9 rounded-lg bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
            >
              {isPending ? "Saving…" : batch ? "Save changes" : "Create batch"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
