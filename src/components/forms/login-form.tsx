"use client";

import {
  AlertCircle,
  ArrowRight,
  LockKeyhole,
  Mail,
  Sparkles,
} from "lucide-react";
import Link from "next/link";


export function LoginForm({ portalRole }: { portalRole: AdminRole }) {
  const role = portalRole;
  const { login, user, ready } = useAdminAuth();
  const router = useRouter();
  const [values, setValues] = useState<LoginValues>({
    email: "",
    password: "",
    remember: true,
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const demoAccount = DEMO_ACCOUNTS.find((account) => account.role === role);

  useEffect(() => {
    if (ready && user) {
      router.replace(dashboardPath(user.role));
    }
  }, [ready, router, user]);

  function update<K extends keyof LoginValues>(key: K, value: LoginValues[K]) {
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

  function useDemoAccount() {
    if (!demoAccount) {
      return;
    }

    setValues({
      email: demoAccount.email,
      password: demoAccount.password,
      remember: true,
    });
    setErrors({});
    setFormError(null);
    document.getElementById("password")?.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting) {
      return;
    }

    const nextErrors = validateLogin(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setFormError("Please fix the highlighted fields and try again.");
      document.getElementById(Object.keys(nextErrors)[0])?.focus();
      return;
    }

    setSubmitting(true);
    setFormError(null);

    try {
      const user = await login(values);
      toast.add({
        type: "success",
        title: `Welcome back, ${user.name.split(" ")[0]}`,
        description:
          user.role === "superadmin"
            ? "You're signed in to the Super Admin console."
            : "You're signed in to the administrator console.",
      });
      router.replace(dashboardPath(user.role));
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

  const badgeTone =
    role === "superadmin"
      ? "border-amber-200 bg-amber-50 text-amber-700"
      : "border-[#d7e7f5] bg-[#eef6fd] text-[#1762a7]";

  return (
    <div>
      

      <div className="mt-7">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em]",
            badgeTone,
          )}
        >
          <Sparkles className="size-3" aria-hidden="true" />
          {roleLabel(role)} portal
        </span>
        <h1 className="mt-4 font-heading text-[2.1rem] font-semibold leading-tight tracking-tight text-slate-950">
          Welcome back
        </h1>
        <p className="mt-2 text-[13px] leading-relaxed text-slate-500">
          {role === "superadmin"
            ? "Sign in with your root credentials to manage administrators, roles, and institutional security."
            : "Sign in with your staff account to manage students, admissions, and university operations."}
        </p>
      </div>

      {formError ? (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-[12px] text-red-700"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">We couldn&apos;t sign you in</p>
            <p className="mt-0.5 leading-relaxed text-red-600">{formError}</p>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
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

        <PasswordField
          id="password"
          label="Password"
          name="password"
          value={values.password}
          onChange={(event) => update("password", event.target.value)}
          error={errors.password}
          autoComplete="current-password"
          placeholder="Enter your password"
          labelAction={
            <Link
              href={portalPath(role, "forgot-password")}
              className="rounded-sm text-[11px] font-semibold text-[#1762a7] transition-colors hover:text-[#12558f] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1762a7]/40"
            >
              Forgot password?
            </Link>
          }
        />

        <label className="flex cursor-pointer items-center gap-2.5 text-[12px] font-medium text-slate-600">
          <input
            type="checkbox"
            checked={values.remember}
            onChange={(event) => update("remember", event.target.checked)}
            className="size-4 rounded border-slate-300 text-[#1762a7] accent-[#1762a7] focus:ring-2 focus:ring-[#1762a7]/30"
          />
          Keep me signed in on this device
        </label>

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
              Verifying credentials…
            </>
          ) : (
            <>
              Sign in securely
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </>
          )}
        </button>
      </form>

      <p className="mt-5 text-center text-[13px] text-slate-500">
        New to the {roleLabel(role).toLowerCase()} portal?{" "}
        <Link
          href={portalPath(role, "register")}
          className="font-semibold text-[#1762a7] underline-offset-4 transition-colors hover:text-[#12558f] hover:underline"
        >
          Create an account
        </Link>
      </p>

      {IS_DEMO_AUTH && demoAccount ? (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white/70 p-3.5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                Demo access
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                No API is connected, so this account lives in your browser.
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-amber-700">
              Local
            </span>
          </div>

          <button
            type="button"
            onClick={useDemoAccount}
            className="mt-3 flex w-full items-center gap-3 rounded-lg border border-slate-200 bg-white p-2.5 text-left transition-colors hover:border-[#cfe2f3] hover:bg-[#f7fbff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1762a7]/40"
          >
            <span
              className={cn(
                "grid size-9 shrink-0 place-items-center rounded-lg text-[11px] font-bold",
                role === "superadmin"
                  ? "bg-amber-50 text-amber-700"
                  : "bg-[#eaf3fb] text-[#1762a7]",
              )}
            >
              {demoAccount.name
                .split(" ")
                .map((part) => part[0])
                .join("")
                .slice(0, 2)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12px] font-bold text-slate-800">
                {demoAccount.email}
              </span>
              <span className="mt-0.5 block font-mono text-[10px] text-slate-400">
                {demoAccount.password}
              </span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-bold text-[#1762a7]">
              Use
              <ArrowRight className="size-3" aria-hidden="true" />
            </span>
          </button>
        </div>
      ) : null}

      <p className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
        <LockKeyhole className="size-3" aria-hidden="true" />
        Protected by university single sign-on
      </p>
    </div>
  );
}
