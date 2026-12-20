"use client";

import { useForm } from "@tanstack/react-form";
import { useState } from "react";
import {
  useApplyForStudentApplication,
  useGetAllBatches,
  useGetAllPrograms,
} from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";

import {
  MAX_ADDITIONAL_FILES,
  StudentApplicationFormZodSchema,
  type StudentApplicationFormValues,
} from "@/validations";
import { Button } from "../../ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "../../ui/field";
import { Input } from "../../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import { Spinner } from "../../ui/spinner";
import { toast } from "../../ui/toast";
import { VerifyEmailForm } from "./verify-email-form";

const applicationDefaultValues: StudentApplicationFormValues = {
  user: {
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    phone: "",
  },
  studentApplication: {
    programId: "",
    batchId: "",
    address: "",
    emergencyPhone: "",
  },
  resume: null,
  additionalFiles: [],
};

export default function StudentApplyForm() {
  const {
    data: programsResponse,
    error: programsError,
    isError: isProgramsError,
    isPending: isProgramsPending,
    refetch: refetchPrograms,
  } = useGetAllPrograms();
  const {
    data: batchesResponse,
    error: batchesError,
    isError: isBatchesError,
    isPending: isBatchesPending,
    refetch: refetchBatches,
  } = useGetAllBatches();
  const { mutateAsync: apply, isPending: isApplying } =
    useApplyForStudentApplication();
  const programs = programsResponse?.data ?? [];
  const batches = batchesResponse?.data ?? [];
  const [verificationEmail, setVerificationEmail] = useState("");
  const [isVerified, setIsVerified] = useState(false);

  const applicationForm = useForm({
    defaultValues: applicationDefaultValues,
    validators: {
      onSubmit: StudentApplicationFormZodSchema,
    },
    onSubmit: async ({ value }) => {
      const { resume, additionalFiles, ...payload } = value;

      try {
        await apply({ payload, resume, additionalFiles });
        setVerificationEmail(value.user.email);
        toast.add({
          title: "Application submitted",
          description: "Check your email for the six-digit verification code.",
          type: "success",
        });
      } catch (error) {
        toast.add({
          title: "Unable to submit application",
          description: getApiErrorMessage(
            error,
            "Please review your information and try again.",
          ),
          type: "error",
        });
      }
    },
  });

  if (isVerified) {
    return (
      <section className="mx-auto w-full max-w-2xl rounded-3xl border border-[#dce5df] bg-white p-6 shadow-xl shadow-[#153b2f]/[0.08] sm:p-9">
        <h1 className="text-2xl font-semibold text-[#18372e]">
          Email verified
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#708078]">
          Your student application has been submitted and is awaiting review.
        </p>
      </section>
    );
  }

  if (verificationEmail) {
    return (
      <VerifyEmailForm
        initialEmail={verificationEmail}
        mode="student-application"
        onVerified={() => setIsVerified(true)}
      />
    );
  }

  return (
    <section className="mx-auto w-full max-w-3xl rounded-3xl border border-[#dce5df] bg-white p-6 shadow-xl shadow-[#153b2f]/[0.08] sm:p-9">
      <div className="mb-7">
        <h1 className="text-3xl font-semibold tracking-tight text-[#18372e]">
          Student application
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#708078]">
          Complete your details and verify your email to submit your
          application.
        </p>
      </div>

      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          void applicationForm.handleSubmit();
        }}
      >
        <FieldGroup className="gap-7">
          <FieldGroup>
            <h2 className="text-lg font-semibold text-[#18372e]">
              Personal information
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <applicationForm.Field name="user.firstName">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>First name</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        autoComplete="given-name"
                        required
                        value={field.state.value}
                        aria-invalid={isInvalid}
                        onBlur={field.handleBlur}
                        onChange={(event) =>
                          field.handleChange(event.target.value)
                        }
                        className="h-11 rounded-xl border-[#dce5df] bg-white px-3.5"
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </applicationForm.Field>
              <applicationForm.Field name="user.middleName">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Middle name</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        autoComplete="additional-name"
                        value={field.state.value}
                        aria-invalid={isInvalid}
                        onBlur={field.handleBlur}
                        onChange={(event) =>
                          field.handleChange(event.target.value)
                        }
                        className="h-11 rounded-xl border-[#dce5df] bg-white px-3.5"
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </applicationForm.Field>
              <applicationForm.Field name="user.lastName">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Last name</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        autoComplete="family-name"
                        required
                        value={field.state.value}
                        aria-invalid={isInvalid}
                        onBlur={field.handleBlur}
                        onChange={(event) =>
                          field.handleChange(event.target.value)
                        }
                        className="h-11 rounded-xl border-[#dce5df] bg-white px-3.5"
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </applicationForm.Field>
              <applicationForm.Field name="user.email">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        type="email"
                        autoComplete="email"
                        required
                        value={field.state.value}
                        aria-invalid={isInvalid}
                        onBlur={field.handleBlur}
                        onChange={(event) =>
                          field.handleChange(event.target.value)
                        }
                        className="h-11 rounded-xl border-[#dce5df] bg-white px-3.5"
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </applicationForm.Field>
              <applicationForm.Field name="user.phone">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Phone</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        type="tel"
                        autoComplete="tel"
                        value={field.state.value}
                        aria-invalid={isInvalid}
                        onBlur={field.handleBlur}
                        onChange={(event) =>
                          field.handleChange(event.target.value)
                        }
                        className="h-11 rounded-xl border-[#dce5df] bg-white px-3.5"
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </applicationForm.Field>
            </div>
          </FieldGroup>

          <FieldGroup>
            <h2 className="text-lg font-semibold text-[#18372e]">
              Program information
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <applicationForm.Field name="studentApplication.programId">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  const programPlaceholder = isProgramsPending
                    ? "Loading programs..."
                    : isProgramsError
                      ? "Unable to load programs"
                      : programs.length === 0
                        ? "No programs available"
                        : "Select a program";
                  const selectedProgram = programs.find(
                    (program) => program.id === field.state.value,
                  );
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Program</FieldLabel>
                      <Select
                        value={field.state.value || null}
                        disabled={
                          isProgramsPending ||
                          isProgramsError ||
                          programs.length === 0
                        }
                        onValueChange={(value) =>
                          field.handleChange(value ?? "")
                        }
                        onOpenChange={(open) => {
                          if (!open) field.handleBlur();
                        }}
                      >
                        <SelectTrigger
                          id={field.name}
                          aria-invalid={isInvalid}
                          className="h-11 w-full rounded-xl border-[#dce5df] bg-white px-3.5 text-sm"
                        >
                          <SelectValue placeholder={programPlaceholder}>
                            {selectedProgram?.name ?? programPlaceholder}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          {programs.map((program) => (
                            <SelectItem key={program.id} value={program.id}>
                              {program.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {isProgramsError && (
                        <div className="flex flex-wrap items-center gap-2 text-sm text-destructive">
                          <p role="alert">
                            {getApiErrorMessage(
                              programsError,
                              "Unable to load programs. Please try again.",
                            )}
                          </p>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="h-7 rounded-lg px-2.5 text-xs"
                            onClick={() => void refetchPrograms()}
                          >
                            Try again
                          </Button>
                        </div>
                      )}
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </applicationForm.Field>
              <applicationForm.Field name="studentApplication.batchId">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  const batchPlaceholder = isBatchesPending
                    ? "Loading batches..."
                    : isBatchesError
                      ? "Unable to load batches"
                      : batches.length === 0
                        ? "No batches available"
                        : "Select a batch";
                  const selectedBatch = batches.find(
                    (batch) => batch.id === field.state.value,
                  );
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Batch</FieldLabel>
                      <Select
                        value={field.state.value || null}
                        disabled={
                          isBatchesPending ||
                          isBatchesError ||
                          batches.length === 0
                        }
                        onValueChange={(value) =>
                          field.handleChange(value ?? "")
                        }
                        onOpenChange={(open) => {
                          if (!open) field.handleBlur();
                        }}
                      >
                        <SelectTrigger
                          id={field.name}
                          aria-invalid={isInvalid}
                          className="h-11 w-full rounded-xl border-[#dce5df] bg-white px-3.5 text-sm"
                        >
                          <SelectValue placeholder={batchPlaceholder}>
                            {selectedBatch?.name ?? batchPlaceholder}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          {batches.map((batch) => (
                            <SelectItem key={batch.id} value={batch.id}>
                              {batch.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {isBatchesError && (
                        <div className="flex flex-wrap items-center gap-2 text-sm text-destructive">
                          <p role="alert">
                            {getApiErrorMessage(
                              batchesError,
                              "Unable to load batches. Please try again.",
                            )}
                          </p>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="h-7 rounded-lg px-2.5 text-xs"
                            onClick={() => void refetchBatches()}
                          >
                            Try again
                          </Button>
                        </div>
                      )}
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </applicationForm.Field>
              <applicationForm.Field name="studentApplication.emergencyPhone">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>
                        Emergency phone
                      </FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        type="tel"
                        value={field.state.value}
                        aria-invalid={isInvalid}
                        onBlur={field.handleBlur}
                        onChange={(event) =>
                          field.handleChange(event.target.value)
                        }
                        className="h-11 rounded-xl border-[#dce5df] bg-white px-3.5"
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </applicationForm.Field>
              <applicationForm.Field name="studentApplication.address">
                {(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field data-invalid={isInvalid} className="sm:col-span-2">
                      <FieldLabel htmlFor={field.name}>Address</FieldLabel>
                      <textarea
                        id={field.name}
                        name={field.name}
                        required
                        rows={4}
                        value={field.state.value}
                        aria-invalid={isInvalid}
                        onBlur={field.handleBlur}
                        onChange={(event) =>
                          field.handleChange(event.target.value)
                        }
                        className="w-full rounded-xl border border-[#dce5df] bg-white px-3.5 py-3 text-sm outline-none focus-visible:border-[#38836d] focus-visible:ring-2 focus-visible:ring-[#38836d]/15"
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </applicationForm.Field>
            </div>
          </FieldGroup>

          <FieldGroup>
            <h2 className="text-lg font-semibold text-[#18372e]">Documents</h2>
            <applicationForm.Field name="resume">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>
                      Resume (optional)
                    </FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="file"
                      accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                      aria-invalid={isInvalid}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(event.target.files?.[0] ?? null)
                      }
                      className="h-auto min-h-11 rounded-xl border-[#dce5df] bg-white px-3.5 py-2"
                    />
                    {field.state.value && (
                      <p className="text-xs text-[#708078]">
                        {field.state.value.name}
                      </p>
                    )}
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            </applicationForm.Field>
            <applicationForm.Field name="additionalFiles">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>
                      Additional files (up to {MAX_ADDITIONAL_FILES})
                    </FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="file"
                      multiple
                      accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                      aria-invalid={isInvalid}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(Array.from(event.target.files ?? []))
                      }
                      className="h-auto min-h-11 rounded-xl border-[#dce5df] bg-white px-3.5 py-2"
                    />
                    {field.state.value.length > 0 && (
                      <ul className="list-inside list-disc text-xs text-[#708078]">
                        {field.state.value.map((file, index) => (
                          <li key={`${file.name}-${file.size}-${index}`}>
                            {file.name}
                          </li>
                        ))}
                      </ul>
                    )}
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            </applicationForm.Field>
          </FieldGroup>

          <Button
            type="submit"
            disabled={isApplying}
            className="h-12 rounded-xl bg-[#176b5b] px-5 text-sm font-semibold text-white hover:bg-[#12594c]"
          >
            {isApplying ? (
              <span className="flex items-center gap-2">
                <Spinner />
                Submitting application
              </span>
            ) : (
              "Submit application"
            )}
          </Button>
        </FieldGroup>
      </form>
    </section>
  );
}
