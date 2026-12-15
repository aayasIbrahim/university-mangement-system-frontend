"use client";

import { useForm } from "@tanstack/react-form";
import { ArrowRight, KeyRound, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import {
  useVerifyAccount,
  useVerifyStudentApplicationEmail,
} from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import {
  StudentApplicationEmailVerifyZodSchema,
  StudentEmailVerifyZodSchema,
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

type VerifyEmailFormMode = "account" | "student-application";

interface VerifyEmailFormProps {
  initialEmail?: string;
  mode?: VerifyEmailFormMode;
  onVerified?: () => void;
}

export function VerifyEmailForm({
  initialEmail = "",
  mode = "account",
  onVerified,
}: VerifyEmailFormProps) {
  const RESEND_COOLDOWN_SECONDS = 120;
  const isApplicationMode = mode === "student-application";
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const [resendTimer, setResendTimer] = useState(RESEND_COOLDOWN_SECONDS);
  const { mutateAsync: verifyAccount, isPending } = useVerifyAccount();
  const {
    mutateAsync: verifyStudentApplication,
    isPending: isApplicationVerifyPending,
  } = useVerifyStudentApplicationEmail();
  const isPendingVerification = isApplicationMode
    ? isApplicationVerifyPending
    : isPending;

  useEffect(() => {
    if (isApplicationMode) {
      return;
    }

    if (resendTimer <= 0) {
      return;
    }

    const timerId = window.setInterval(() => {
      setResendTimer((current) => Math.max(0, current - 1));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [isApplicationMode, resendTimer]);

  const form = useForm({
    defaultValues: {
      email: initialEmail,
      otp: "",
    },
    validators: {
      onSubmit: isApplicationMode
        ? StudentApplicationEmailVerifyZodSchema
        : StudentEmailVerifyZodSchema,
    },
    onSubmit: async ({ value }) => {
      setFormError(null);
      try {
        if (isApplicationMode) {
          await verifyStudentApplication(value);
        } else {
          await verifyAccount(value);
        }
        toast.add({
          title: "Email verified",
          description: isApplicationMode
            ? "Your application is now awaiting review."
            : "Your student account is ready.",
          type: "success",
        });
        if (isApplicationMode) {
          onVerified?.();
        } else {
          router.push("/student-portal");
        }
      } catch (error) {
        const message = getApiErrorMessage(
          error,
          "Unable to verify your email. Check the code and try again.",
        );
        setFormError(message);
        toast.add({
          title: "Email verification failed",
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
          <KeyRound aria-hidden="true" className="size-6" />
        </span>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-[#18372e]">
          Verify your email
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#708078]">
          Enter the six-digit verification code we sent to your email.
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

      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          void form.handleSubmit();
        }}
      >
        <FieldGroup className="gap-5">
          <form.Field name="email">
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
                      onChange={(event) => {
                        setFormError(null);
                        field.handleChange(event.target.value);
                      }}
                      className="h-12 rounded-xl border-[#dce5df] bg-white pl-10 pr-3.5 placeholder:text-[#a0ada6] focus-visible:border-[#38836d] focus-visible:ring-[#38836d]/15"
                    />
                  </div>
                  {isInvalid && (
                    <FieldError errors={field.state.meta.errors} />
                  )}
                </Field>
              );
            }}
          </form.Field>

          <form.Field name="otp">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel
                    className="text-[13px] font-semibold text-[#263b35]"
                    htmlFor={field.name}
                  >
                    Verification code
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
                    onChange={(value) => {
                      setFormError(null);
                      field.handleChange(value);
                    }}
                    containerClassName="justify-center"
                  >
                    <InputOTPGroup className="gap-2">
                      {Array.from({ length: 6 }, (_, index) => (
                        <InputOTPSlot
                          key={index}
                          index={index}
                          aria-invalid={isInvalid}
                          className="size-12 rounded-xl border border-[#dce5df] bg-white text-base font-semibold text-[#18372e] first:border-l"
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
          </form.Field>

          <Button
            type="submit"
            disabled={isPendingVerification}
            className="h-12 w-full justify-between rounded-xl bg-[#176b5b] px-5 text-sm font-semibold text-white shadow-md shadow-[#176b5b]/15 hover:bg-[#12594c]"
          >
            {isPending ? (
              <span className="flex items-center gap-2">
                <Spinner />
                Verifying email
              </span>
            ) : isApplicationMode ? (
              "Verify application"
            ) : (
              "Verify account"
            )}
            {!isPending && (
              <ArrowRight aria-hidden="true" className="size-4" />
            )}
          </Button>
        </FieldGroup>
      </form>

      {!isApplicationMode && (
        <>
          <div className="mt-5 text-center text-sm text-[#708078]">
            <span>Didn&apos;t receive the code? </span>
            {resendTimer > 0 ? (
              <span className="font-semibold text-[#708078]">
                Resend in {Math.floor(resendTimer / 60)}:
                {String(resendTimer % 60).padStart(2, "0")}
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setResendTimer(RESEND_COOLDOWN_SECONDS)}
                className="font-semibold text-[#176b5b] underline decoration-[#9fc5b2] underline-offset-4 hover:text-[#104c40]"
              >
                Resend code
              </button>
            )}
          </div>

          <p className="mt-7 text-center text-sm text-[#708078]">
            Need to start over?{" "}
            <Link
              href="/register"
              className="font-semibold text-[#176b5b] underline decoration-[#9fc5b2] underline-offset-4 hover:text-[#104c40]"
            >
              Register again
            </Link>
          </p>
        </>
      )}
    </section>
  );
}
