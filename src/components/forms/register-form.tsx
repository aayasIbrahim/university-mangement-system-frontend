"use client";

import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  IdCard,
  KeyRound,
  Mail,
  ShieldAlert,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { FormField, SelectField } from "@/components/auth/form-field";
import { PasswordField } from "@/components/auth/password-field";
import { PasswordStrength } from "@/components/auth/password-strength";
import { PortalTabs } from "@/components/auth/portal-tabs";
import { toast } from "@/components/ui/toast";
import {
  ACCESS_CODES,
  DEPARTMENTS,
  IS_DEMO_AUTH,
  roleLabel,
} from "@/lib/auth/constants";
import { dashboardPath, portalPath } from "@/lib/auth/paths";
import { AuthError } from "@/lib/auth/service";
import type {
  AdminRole,
  AdminUser,
  FieldErrors,
  RegisterValues,
} from "@/lib/auth/types";
import { validateRegister } from "@/lib/auth/validation";
import { useAdminAuth } from "@/providers/admin-auth.provider";
import { cn } from "@/lib/utils";

const initialValues: RegisterValues = {
  name: "",
  email: "",
  employeeId: "",
  department: "",
  password: "",
  confirmPassword: "",
  accessCode: "",
  terms: false,
};

export function RegisterForm({ portalRole }: { portalRole: AdminRole }) {
  const role = portalRole;
  const { register, user, ready } = useAdminAuth();
  const router = useRouter();
  const [values, setValues] = useState<RegisterValues>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [createdUser, setCreatedUser] = useState<AdminUser | null>(null);

  const isSuper = role === "superadmin";

  useEffect(() => {
    if (ready && user) {
      router.replace(dashboardPath(user.role));
    }
  }, [ready, router, user]);

  function update<K extends keyof RegisterValues>(
    key: K,
    value: RegisterValues[K],
  ) {
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => {
      if (!(key in previous)) {
        return previous;
      }
      const next = { ...previous };
      delete next[key];
      return next;
    });
    setFormError(null);
  }

  function resetForm() {
    setValues(initialValues);
    setErrors({});
    setFormError(null);
    setSubmitting(false);
    setCreatedUser(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting) {
      return;
    }

    const nextErrors = validateRegister(values, role);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setFormError("Please fix the highlighted fields and try again.");
      document.getElementById(Object.keys(nextErrors)[0])?.focus();
      return;
    }

    setSubmitting(true);
    setFormError(null);

    try {
      const user = await register({
        name: values.name,
        email: values.email,
        employeeId: values.employeeId,
        department: values.department,
        password: values.password,
        role,
        accessCode: values.accessCode,
      });

      setCreatedUser(user);
      toast.add({
        type: "success",
        title: "Account created",
        description: `${roleLabel(role)} access is ready for ${user.email}.`,
      });
    } catch (error) {
      if (error instanceof AuthError) {
        setFormError(error.message);
        if (error.fieldErrors) {
          setErrors((previous) => ({ ...previous, ...error.fieldErrors }));
        }
      } else {
        setFormError("Something went wrong. Please try again.");
      }
      setSubmitting(false);
    }
  }

  if (createdUser) {
    return (
      <div>
        <PortalTabs activeRole={role} page="register" />

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xl shadow-slate-900/5 sm:p-8">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="size-7" aria-hidden="true" />
          </span>
          <h1 className="mt-5 font-heading text-2xl font-semibold tracking-tight text-slate-950">
            Account created
          </h1>
          <p className="mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-slate-500">
            The {roleLabel(role).toLowerCase()} account for{" "}
            <span className="font-semibold text-slate-700">
              {createdUser.email}
            </span>{" "}
            is ready. You can now sign in with your password.
          </p>

          <dl className="mt-5 space-y-2 rounded-xl bg-slate-50 p-3.5 text-left text-[11px]">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-slate-400">Staff ID</dt>
              <dd className="font-semibold text-slate-700">
                {createdUser.employeeId || "—"}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-slate-400">Department</dt>
              <dd className="max-w-[60%] truncate font-semibold text-slate-700">
                {createdUser.department || "—"}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-slate-400">Access level</dt>
              <dd
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-bold",
                  isSuper
                    ? "bg-amber-50 text-amber-700"
                    : "bg-[#eaf3fb] text-[#1762a7]",
                )}
              >
                {isSuper ? (
                  <ShieldCheck className="size-3" aria-hidden="true" />
                ) : (
                  <BadgeCheck className="size-3" aria-hidden="true" />
                )}
                {roleLabel(role)}
              </dd>
            </div>
          </dl>

          <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
            If your institution requires approval, a Super Admin will review the
            request before your first sign-in.
          </p>

          <Link
            href={portalPath(role, "login")}
            className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1762a7] px-4 text-sm font-semibold text-white shadow-lg shadow-[#1762a7]/20 transition-colors hover:bg-[#12558f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1762a7]/25"
          >
            Continue to sign in
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={resetForm}
            className="mt-3 text-[12px] font-semibold text-slate-500 transition-colors hover:text-slate-800"
          >
            Register another account
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PortalTabs activeRole={role} page="register" />

      <div className="mt-7">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em]",
            isSuper
              ? "border-amber-200 bg-amber-50 text-amber-700"
              : "border-[#d7e7f5] bg-[#eef6fd] text-[#1762a7]",
          )}
        >
          {isSuper ? (
            <ShieldCheck className="size-3" aria-hidden="true" />
          ) : (
            <BadgeCheck className="size-3" aria-hidden="true" />
          )}
          {roleLabel(role)} registration
        </span>
        <h1 className="mt-4 font-heading text-[2rem] font-semibold leading-tight tracking-tight text-slate-950">
          {isSuper ? "Request root access" : "Create your account"}
        </h1>
        <p className="mt-2 text-[13px] leading-relaxed text-slate-500">
          {isSuper
            ? "Root access is reserved for institutional leadership. You'll need the Super Admin access key to register."
            : "Join the staff workspace. You'll need the invitation code shared by your Super Admin."}
        </p>
      </div>

      {isSuper ? (
        <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-3 text-[11px] leading-relaxed text-amber-800">
          <ShieldAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>
            <span className="font-bold">Elevated privileges.</span> Super Admin
            accounts can manage staff roles, security settings, and
            institutional data. Every action is written to the audit log.
          </p>
        </div>
      ) : null}

      {formError ? (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-[12px] text-red-700"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">
              We couldn&apos;t create your account
            </p>
            <p className="mt-0.5 leading-relaxed text-red-600">{formError}</p>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <FormField
          id="name"
          label="Full name"
          icon={UserRound}
          name="name"
          value={values.name}
          onChange={(event) => update("name", event.target.value)}
          error={errors.name}
          autoComplete="name"
          placeholder="e.g. Amelia Hart"
        />

        <FormField
          id="email"
          label="Work email"
          icon={Mail}
          type="email"
          name="email"
          value={values.email}
          onChange={(event) => update("email", event.target.value)}
          error={errors.email}
          autoComplete="email"
          inputMode="email"
          placeholder="you@crestmont.edu"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            id="employeeId"
            label="Staff ID"
            icon={IdCard}
            name="employeeId"
            value={values.employeeId}
            onChange={(event) => update("employeeId", event.target.value)}
            error={errors.employeeId}
            autoComplete="off"
            placeholder="CR-2041"
          />

          <SelectField
            id="department"
            label="Department"
            icon={Building2}
            name="department"
            value={values.department}
            onChange={(event) => update("department", event.target.value)}
            error={errors.department}
          >
            <option value="">Select department</option>
            {DEPARTMENTS.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </SelectField>
        </div>

        <div className="space-y-2">
          <PasswordField
            id="password"
            label="Password"
            name="password"
            value={values.password}
            onChange={(event) => update("password", event.target.value)}
            error={errors.password}
            autoComplete="new-password"
            placeholder="Create a strong password"
          />
          <PasswordStrength password={values.password} />
        </div>

        <PasswordField
          id="confirmPassword"
          label="Confirm password"
          name="confirmPassword"
          value={values.confirmPassword}
          onChange={(event) => update("confirmPassword", event.target.value)}
          error={errors.confirmPassword}
          autoComplete="new-password"
          placeholder="Re-enter your password"
        />

        <FormField
          id="accessCode"
          label={isSuper ? "Super Admin access key" : "Invitation code"}
          icon={KeyRound}
          name="accessCode"
          value={values.accessCode}
          onChange={(event) => update("accessCode", event.target.value)}
          error={errors.accessCode}
          autoComplete="off"
          placeholder={isSuper ? "XXXX-ROOT-XXXX" : "XXXX-ADMIN-XXXX"}
          hint={
            IS_DEMO_AUTH ? (
              <>
                Demo code:{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600">
                  {ACCESS_CODES[role]}
                </code>
              </>
            ) : isSuper ? (
              "Issued by the Office of the President or IT security."
            ) : (
              "Ask your Super Admin for an invitation code."
            )
          }
        />

        <div>
          <label className="flex cursor-pointer items-start gap-2.5 text-[12px] leading-relaxed text-slate-600">
            <input
              id="terms"
              type="checkbox"
              checked={values.terms}
              onChange={(event) => update("terms", event.target.checked)}
              aria-invalid={Boolean(errors.terms)}
              aria-describedby={errors.terms ? "terms-error" : undefined}
              className="mt-0.5 size-4 shrink-0 rounded border-slate-300 text-[#1762a7] accent-[#1762a7] focus:ring-2 focus:ring-[#1762a7]/30"
            />
            <span>
              I agree to the{" "}
              <span className="font-semibold text-slate-800">
                staff acceptable use policy
              </span>{" "}
              and understand that my activity may be audited.
            </span>
          </label>
          {errors.terms ? (
            <p
              id="terms-error"
              role="alert"
              className="mt-1.5 flex items-start gap-1.5 text-[11px] font-medium text-red-600"
            >
              <AlertCircle
                className="mt-px size-3.5 shrink-0"
                aria-hidden="true"
              />
              {errors.terms}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="group flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1762a7] px-4 text-sm font-semibold text-white shadow-lg shadow-[#1762a7]/20 transition-all hover:bg-[#12558f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1762a7]/25 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? (
            <>
              <span
                className="size-4 animate-spin rounded-full border-2 border-white/35 border-t-white"
                aria-hidden="true"
              />
              Creating your account…
            </>
          ) : (
            <>
              {isSuper ? "Request Super Admin access" : "Create account"}
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </>
          )}
        </button>
      </form>

      <p className="mt-5 text-center text-[13px] text-slate-500">
        Already registered?{" "}
        <Link
          href={portalPath(role, "login")}
          className="font-semibold text-[#1762a7] underline-offset-4 transition-colors hover:text-[#12558f] hover:underline"
        >
          Sign in to your portal
        </Link>
      </p>
    </div>
  );
}
