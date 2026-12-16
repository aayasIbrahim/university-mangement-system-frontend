import { Suspense } from "react";
import { VerifyEmailForm } from "@/components/forms/auth/verify-email-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verify your email",
  description: "Verify your email to activate your student account.",
};

type VerifyEmailPageProps = {
  searchParams: Promise<{ email?: string | string[] }>;
};

async function VerifyEmailContent({ searchParams }: VerifyEmailPageProps) {
  const { email } = await searchParams;
  const initialEmail = typeof email === "string" ? email : "";

  return <VerifyEmailForm initialEmail={initialEmail} />;
}

export default function VerifyEmailPage(props: VerifyEmailPageProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4f8f5] px-4 py-10">
      <Suspense
        fallback={
          <p role="status" className="text-sm text-slate-500">
            Loading email verification…
          </p>
        }
      >
        <VerifyEmailContent searchParams={props.searchParams} />
      </Suspense>
    </main>
  );
}
