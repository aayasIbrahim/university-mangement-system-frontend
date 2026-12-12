import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = {
  title: "Reset your administrator password",
  description: "Recover access to your Crestmont University staff account.",
};

export default function AdminForgotPasswordPage() {
  return (
    <AuthShell portalRole="admin">
      <ForgotPasswordForm portalRole="admin" />
    </AuthShell>
  );
}
