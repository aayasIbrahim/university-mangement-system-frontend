import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/forms/register-form";

export const metadata: Metadata = {
  title: "Create an administrator account",
  description:
    "Register a Crestmont University staff account with your invitation code.",
};

export default function AdminRegisterPage() {
  return (
    <AuthShell portalRole="admin">
      <RegisterForm portalRole="admin" />
    </AuthShell>
  );
}
