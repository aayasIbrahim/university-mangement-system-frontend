import RoleGuard from "@/components/auth/role-guard";
import DashboardShell from "@/components/dashboard/dashboard-shell";
import { Role } from "@/types";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Registrar dashboard",
  description: "Academic records and administration workspace for registrars.",
};

export default function RegistrarLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <RoleGuard roles={[Role.REGISTRAR]}>
      <DashboardShell role={Role.REGISTRAR}>{children}</DashboardShell>
    </RoleGuard>
  );
}
