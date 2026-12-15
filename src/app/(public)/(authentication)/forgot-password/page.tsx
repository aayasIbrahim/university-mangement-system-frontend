import { ForgotPasswordForm } from "@/components/forms/auth/forgot-password-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset your password",
  description: "Recover access to your Crestmont University account.",
};

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4f8f5] px-4 py-10">
      <ForgotPasswordForm />
    </main>
  );
}
