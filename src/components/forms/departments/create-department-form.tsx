"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import type { CreateDepartmentPayload } from "@/validations";
import { CreateDepartmentZodSchema } from "@/validations";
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

interface CreateDepartmentFormProps {
  open: boolean;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (payload: CreateDepartmentPayload) => Promise<void>;
}

interface CreateDepartmentFormValues {
  name: string;
  code: string;
  description: string | undefined;
  adminId: string | undefined;
}

export function CreateDepartmentForm({
  open,
  isPending,
  onOpenChange,
  onSubmit,
}: CreateDepartmentFormProps) {
  const [formError, setFormError] = useState("");
  const defaultValues: CreateDepartmentFormValues = {
    name: "",
    code: "",
    description: undefined,
    adminId: undefined,
  };
  const form = useForm({
    defaultValues,
    validators: {
      onSubmit: CreateDepartmentZodSchema,
    },
    onSubmit: async ({ value }) => {
      setFormError("");
      try {
        await onSubmit({
          name: value.name.trim(),
          code: value.code.trim(),
          description: value.description?.trim() || null,
          adminId: value.adminId?.trim() || null,
        });
        form.reset();
      } catch (error) {
        setFormError(
          getApiErrorMessage(error, "Unable to create the department."),
        );
      }
    },
  });

  const closeForm = (nextOpen: boolean) => {
    if (!nextOpen) {
      form.reset();
      setFormError("");
    }
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={closeForm}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Create department</DialogTitle>
          <DialogDescription>
            Enter the department information. Admin ID is optional.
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
                  <FieldLabel htmlFor={field.name}>Department name</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    required
                    minLength={2}
                    maxLength={120}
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
                  <FieldLabel htmlFor={field.name}>Department code</FieldLabel>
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
                    maxLength={1000}
                  />
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <form.Field name="adminId">
            {(field) => {
              const invalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={invalid}>
                  <FieldLabel htmlFor={field.name}>
                    Department admin ID (optional)
                  </FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value ?? ""}
                    onBlur={field.handleBlur}
                    onChange={(event) =>
                      field.handleChange(event.target.value || undefined)
                    }
                    placeholder="UUID"
                  />
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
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
              {isPending ? "Saving…" : "Create department"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
