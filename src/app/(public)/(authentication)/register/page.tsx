import type { Metadata } from "next";
import { RegisterForm } from "@/components/forms/auth/register-form";

export const metadata: Metadata = {
  title: "Create a student account",
  description: "Create a Crestmont University student account.",
};

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4f8f5] px-4 py-10">
      <RegisterForm />
    </main>
  );
}
