"use client";

import { useForm } from "@tanstack/react-form";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  Mail,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { z } from "zod";
import { useForgotPassword, useResetPassword } from "@/hooks";
import {
  ForgotPasswordZodSchema,
  ResetPasswordZodSchema,
} from "@/validations";
import { Button } from "../../ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "../../ui/field";
import { Input } from "../../ui/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../../ui/input-otp";
import { Spinner } from "../../ui/spinner";
import { toast } from "../../ui/toast";

const resetFormSchema = ResetPasswordZodSchema.omit({ email: true })
  .extend({
    confirmPassword: z.string().min(1, "Please confirm your new password"),
  })
  .refine((value) => value.newPassword === value.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

function getApiErrorMessage(error: unknown, fallback: string) {
  if (typeof error === "object" && error !== null) {
    if ("data" in error && typeof error.data === "object" && error.data) {
      if ("message" in error.data && typeof error.data.message === "string") {
        return error.data.message;
      }
    }
    if ("message" in error && typeof error.message === "string") {
      return error.message;
    }
  }
  return fallback;
}

export function ForgotPasswordForm() {
  const router = useRouter();
  const { mutateAsync: requestReset, isPending: isRequestPending } =
    useForgotPassword();
  const { mutateAsync: resetPassword, isPending: isResetPending } =
    useResetPassword();
  const [step, setStep] = useState<"email" | "reset">("email");
  const [requestedEmail, setRequestedEmail] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const requestForm = useForm({
    defaultValues: {
      email: "",
    },
    validators: {
      onSubmit: ForgotPasswordZodSchema,
    },
    onSubmit: async ({ value }) => {
      setFormError(null);
      try {
        await requestReset(value);
        setRequestedEmail(value.email);
        setStep("reset");
        toast.add({
          title: "Verification code sent",
          description: "Check your inbox for the six-digit reset code.",
          type: "success",
        });
      } catch (error) {
        const message = getApiErrorMessage(
          error,
          "We could not send a reset code. Please try again.",
        );
        setFormError(message);
        toast.add({
          title: "Password reset request failed",
          description: message,
          type: "error",
        });
      }
    },
  });

  const resetForm = useForm({
    defaultValues: {
      otp: "",
      newPassword: "",
      confirmPassword: "",
    },
    validators: {
      onSubmit: resetFormSchema,
    },
    onSubmit: async ({ value }) => {
      setFormError(null);
      try {
        await resetPassword({
          email: requestedEmail,
          otp: value.otp,
          newPassword: value.newPassword,
        });
        toast.add({
          title: "Password updated",
          description: "Your password has been changed. Sign in to continue.",
          type: "success",
        });
        router.push("/login");
      } catch (error) {
        const message = getApiErrorMessage(
          error,
          "We could not reset your password. Check the code and try again.",
        );
        setFormError(message);
        toast.add({
          title: "Password reset failed",
          description: message,
          type: "error",
        });
      }
    },
  });

  return (
    <section className="mx-auto w-full max-w-md rounded-3xl border border-[#dce5df] bg-white p-6 shadow-xl shadow-[#153b2f]/[0.08] sm:p-9">
      <div className="mb-7 text-center">
        <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#eaf4ef] text-[#176b5b]">
          {step === "email" ? (
            <LockKeyhole aria-hidden="true" className="size-6" />
          ) : (
            <KeyRound aria-hidden="true" className="size-6" />
          )}
        </span>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-[#18372e]">
          {step === "email" ? "Forgot your password?" : "Reset your password"}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#708078]">
          {step === "email"
            ? "Enter the email address linked to your account and we’ll send you a reset code."
            : `Enter the six-digit code sent to ${requestedEmail} and choose a new password.`}
        </p>
      </div>

      {formError && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {formError}
        </div>
      )}

      {step === "email" ? (
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            void requestForm.handleSubmit();
          }}
        >
          <FieldGroup className="gap-5">
            <requestForm.Field name="email">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel
                      className="text-[13px] font-semibold text-[#263b35]"
                      htmlFor={field.name}
                    >
                      Email address
                    </FieldLabel>
                    <div className="relative">
                      <Mail
                        aria-hidden="true"
                        className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#7c8c85]"
                      />
                      <Input
                        id={field.name}
                        name={field.name}
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        aria-invalid={isInvalid}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(event) =>
                          field.handleChange(event.target.value)
                        }
                        className="h-12 rounded-xl border-[#dce5df] bg-white pl-10 pr-3.5 placeholder:text-[#a0ada6] focus-visible:border-[#38836d] focus-visible:ring-[#38836d]/15"
                      />
                    </div>
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            </requestForm.Field>
            <Button
              type="submit"
              disabled={isRequestPending}
              className="h-12 w-full justify-between rounded-xl bg-[#176b5b] px-5 text-sm font-semibold text-white shadow-md shadow-[#176b5b]/15 hover:bg-[#12594c]"
            >
              {isRequestPending ? (
                <span className="flex items-center gap-2">
                  <Spinner />
                  Sending code
                </span>
              ) : (
                "Send reset code"
              )}
              {!isRequestPending && (
                <ArrowRight aria-hidden="true" className="size-4" />
              )}
            </Button>
          </FieldGroup>
        </form>
      ) : (
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            void resetForm.handleSubmit();
          }}
        >
          <FieldGroup className="gap-4">
            <resetForm.Field name="otp">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel
                      className="text-[13px] font-semibold text-[#263b35]"
                      htmlFor={field.name}
                    >
                      Six-digit verification code
                    </FieldLabel>
                    <InputOTP
                      id={field.name}
                      name={field.name}
                      maxLength={6}
                      pattern={REGEXP_ONLY_DIGITS}
                      autoComplete="one-time-code"
                      aria-invalid={isInvalid}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={field.handleChange}
                      containerClassName="justify-center"
                    >
                      <InputOTPGroup className="gap-2">
                        {Array.from({ length: 6 }, (_, index) => (
                          <InputOTPSlot
                            key={index}
                            index={index}
                            aria-invalid={isInvalid}
                            className="size-12 rounded-xl border border-[#dce5df] bg-white text-base font-semibold text-[#18372e] first:border-l focus-visible:border-[#38836d]"
                          />
                        ))}
                      </InputOTPGroup>
                    </InputOTP>
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            </resetForm.Field>

            <resetForm.Field name="newPassword">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel
                      className="text-[13px] font-semibold text-[#263b35]"
                      htmlFor={field.name}
                    >
                      New password
                    </FieldLabel>
                    <div className="relative">
                      <LockKeyhole
                        aria-hidden="true"
                        className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#7c8c85]"
                      />
                      <Input
                        id={field.name}
                        name={field.name}
                        type={isPasswordVisible ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Create a strong password"
                        aria-invalid={isInvalid}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(event) =>
                          field.handleChange(event.target.value)
                        }
                        className="h-12 rounded-xl border-[#dce5df] bg-white pl-10 pr-12 placeholder:text-[#a0ada6] focus-visible:border-[#38836d] focus-visible:ring-[#38836d]/15"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setIsPasswordVisible((visible) => !visible)
                        }
                        aria-label={
                          isPasswordVisible ? "Hide password" : "Show password"
                        }
                        aria-pressed={isPasswordVisible}
                        className="absolute inset-y-0 right-1 flex size-10 items-center justify-center self-center rounded-lg text-[#708078] transition-colors hover:bg-[#eef4ef] hover:text-[#176b5b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38836d]"
                      >
                        {isPasswordVisible ? (
                          <EyeOff aria-hidden="true" className="size-4" />
                        ) : (
                          <Eye aria-hidden="true" className="size-4" />
                        )}
                      </button>
                    </div>
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            </resetForm.Field>

            <resetForm.Field name="confirmPassword">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel
                      className="text-[13px] font-semibold text-[#263b35]"
                      htmlFor={field.name}
                    >
                      Confirm new password
                    </FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      type={isPasswordVisible ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Re-enter your new password"
                      aria-invalid={isInvalid}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      className="h-12 rounded-xl border-[#dce5df] bg-white px-3.5 placeholder:text-[#a0ada6] focus-visible:border-[#38836d] focus-visible:ring-[#38836d]/15"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            </resetForm.Field>

            <Button
              type="submit"
              disabled={isResetPending}
              className="mt-1 h-12 w-full justify-between rounded-xl bg-[#176b5b] px-5 text-sm font-semibold text-white shadow-md shadow-[#176b5b]/15 hover:bg-[#12594c]"
            >
              {isResetPending ? (
                <span className="flex items-center gap-2">
                  <Spinner />
                  Updating password
                </span>
              ) : (
                "Update password"
              )}
              {!isResetPending && (
                <ArrowRight aria-hidden="true" className="size-4" />
              )}
            </Button>
          </FieldGroup>
        </form>
      )}

      <div className="mt-6 flex items-center justify-between text-sm">
        {step === "reset" ? (
          <button
            type="button"
            onClick={() => {
              setFormError(null);
              setStep("email");
            }}
            className="inline-flex items-center gap-1.5 font-medium text-[#176b5b] hover:underline"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Change email
          </button>
        ) : (
          <span />
        )}
        {step === "reset" && (
          <button
            type="button"
            disabled={isRequestPending}
            onClick={() => {
              setFormError(null);
              void requestForm.handleSubmit();
            }}
            className="font-medium text-[#176b5b] hover:underline disabled:opacity-50"
          >
            {isRequestPending ? "Resending…" : "Resend code"}
          </button>
        )}
      </div>

      <p className="mt-5 text-center text-sm text-[#708078]">
        Remember your password?{" "}
        <Link
          href="/login"
          className="font-semibold text-[#176b5b] underline decoration-[#9fc5b2] underline-offset-4 hover:text-[#104c40]"
        >
          Sign in
        </Link>
      </p>
    </section>
  );
}
