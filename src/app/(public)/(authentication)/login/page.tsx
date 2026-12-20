import type { Metadata } from "next";
import GuestOnlyGuard from "@/components/auth/guest-only-guard";
import { LoginForm } from "@/components/forms/auth/login-form";

export const metadata: Metadata = {
  title: "Student sign in",
  description: "Sign in to your Crestmont University account.",
};

export default function LoginPage() {
  return (
    <GuestOnlyGuard>
      <main className="flex min-h-screen items-center justify-center bg-[#f4f8f5] px-4 py-10">
        <LoginForm />
      </main>
    </GuestOnlyGuard>
  );
}
