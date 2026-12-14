"use client";

import { useForm } from "@tanstack/react-form";
import { useQueryClient } from "@tanstack/react-query";
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { getMe } from "@/api";
import { useLogin } from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import { dashboardPathByRole } from "@/routes";
import { LoginZodSchema } from "@/validations";
import GoogleLoginComponent from "../modules/google-login";
import { Button } from "../ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "../ui/field";
import { Input } from "../ui/input";
import { Spinner } from "../ui/spinner";
import { toast } from "../ui/toast";

export function LoginForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const { mutateAsync: login, isPending } = useLogin();
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    validators: {
      onSubmit: LoginZodSchema,
    },
    onSubmit: async ({ value }) => {
      setFormError(null);
      try {
        await login(value);
        const response = await getMe();
        const dashboardPath = dashboardPathByRole[response.data.role];

        if (!dashboardPath) {
          setFormError("Your account role does not have a dashboard.");
          return;
        }

        queryClient.setQueryData(["user"], response);
        toast.add({
          title: "Login successful",
          description: "Welcome back.",
          type: "success",
        });
        router.replace(dashboardPath);
      } catch (error) {
        console.error("Login error:", error);
        setFormError(
          getApiErrorMessage(
            error,
            "Unable to sign in. Please check your details and try again.",
          ),
        );
      }
    },
  });

  return (
    <section className="mx-auto w-full max-w-md rounded-3xl border border-[#dce5df] bg-white p-6 shadow-xl shadow-[#153b2f]/[0.08] sm:p-9">
      <div className="mb-7 text-center">
        <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#eaf4ef] text-[#176b5b]">
          <ShieldCheck aria-hidden="true" className="size-6" />
        </span>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-[#18372e]">
          Welcome back
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#708078]">
          Sign in to continue to your university account.
        </p>
      </div>

      {formError && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircle
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0"
          />
          <p>{formError}</p>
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
                      placeholder="you@example.com"
                      autoComplete="email"
                      aria-invalid={isInvalid}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) => {
                        setFormError(null);
                        field.handleChange(event.target.value);
                      }}
                      className="h-12 rounded-xl border-[#dce5df] bg-white pl-10 pr-3.5 shadow-sm shadow-[#153b2f]/[0.03] placeholder:text-[#a0ada6] focus-visible:border-[#38836d] focus-visible:ring-[#38836d]/15"
                    />
                  </div>
                  {isInvalid && (
                    <FieldError errors={field.state.meta.errors} />
                  )}
                </Field>
              );
            }}
          </form.Field>

          <form.Field name="password">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <div className="flex items-center justify-between">
                    <FieldLabel
                      className="text-[13px] font-semibold text-[#263b35]"
                      htmlFor={field.name}
                    >
                      Password
                    </FieldLabel>
                    <Link
                      href="/forgot-password"
                      className="text-xs font-medium text-[#176b5b] hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <LockKeyhole
                      aria-hidden="true"
                      className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#7c8c85]"
                    />
                    <Input
                      id={field.name}
                      name={field.name}
                      type={isPasswordVisible ? "text" : "password"}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      aria-invalid={isInvalid}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) => {
                        setFormError(null);
                        field.handleChange(event.target.value);
                      }}
                      className="h-12 rounded-xl border-[#dce5df] bg-white pl-10 pr-12 shadow-sm shadow-[#153b2f]/[0.03] placeholder:text-[#a0ada6] focus-visible:border-[#38836d] focus-visible:ring-[#38836d]/15"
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
          </form.Field>

          <Button
            disabled={isPending}
            type="submit"
            className="mt-1 h-12 w-full justify-between rounded-xl bg-[#176b5b] px-5 text-sm font-semibold text-white shadow-md shadow-[#176b5b]/15 hover:bg-[#12594c]"
          >
            {isPending ? (
              <span className="flex items-center gap-2">
                <Spinner />
                Signing in
              </span>
            ) : (
              "Sign in"
            )}
            {!isPending && (
              <ArrowRight aria-hidden="true" className="size-4" />
            )}
          </Button>
        </FieldGroup>

        <FieldSeparator className="my-4 text-xs">
          or continue with
        </FieldSeparator>
        <div className="flex justify-center [&>div]:max-w-full">
          <GoogleLoginComponent />
        </div>
      </form>

      <p className="mt-7 text-center text-sm text-[#708078]">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-[#176b5b] underline decoration-[#9fc5b2] underline-offset-4 transition-colors hover:text-[#104c40]"
        >
          Create an account
        </Link>
      </p>
    </section>
  );
}
