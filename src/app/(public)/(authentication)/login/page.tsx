import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/forms/login-form";

export const metadata: Metadata = {
  title: "Administrator sign in",
  description:
    "Sign in to the Crestmont University administrator console with your staff account.",
};

export default function AdminLoginPage() {
  return (
    <AuthShell portalRole="admin">
      <LoginForm portalRole="admin" />
    </AuthShell>
  );
}
