import type { Metadata } from "next";
import { VerifyEmailForm } from "@/components/forms/verify-email-form";

export const metadata: Metadata = {
  title: "Verify your email",
  description: "Verify your email to activate your student account.",
};

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string | string[] }>;
}) {
  const { email } = await searchParams;
  const initialEmail = typeof email === "string" ? email : "";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4f8f5] px-4 py-10">
      <VerifyEmailForm initialEmail={initialEmail} />
    </main>
  );
}
