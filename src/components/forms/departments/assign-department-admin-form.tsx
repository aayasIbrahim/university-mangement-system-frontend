"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import type { AssignDepartmentAdminPayload } from "@/validations";
import { AssignDepartmentAdminZodSchema } from "@/validations";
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

interface AssignDepartmentAdminFormProps {
  open: boolean;
  initialAdminId: string | null;
  departmentName: string;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (payload: AssignDepartmentAdminPayload) => Promise<void>;
}

export function AssignDepartmentAdminForm({
  open,
  initialAdminId,
  departmentName,
  isPending,
  onOpenChange,
  onSubmit,
}: AssignDepartmentAdminFormProps) {
  const [formError, setFormError] = useState("");
  const form = useForm({
    defaultValues: {
      adminId: initialAdminId,
    },
    validators: {
      onSubmit: AssignDepartmentAdminZodSchema,
    },
    onSubmit: async ({ value }) => {
      setFormError("");
      try {
        await onSubmit(value);
      } catch (error) {
        setFormError(
          getApiErrorMessage(error, "Unable to assign the department admin."),
        );
      }
    },
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Assign department admin</DialogTitle>
          <DialogDescription>
            Set an admin for {departmentName}. Leave blank to remove the current
            admin.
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
          <form.Field name="adminId">
            {(field) => {
              const invalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={invalid}>
                  <FieldLabel htmlFor={field.name}>Admin user ID</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value ?? ""}
                    onBlur={field.handleBlur}
                    onChange={(event) =>
                      field.handleChange(event.target.value || null)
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
              {isPending ? "Saving…" : "Save admin"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
