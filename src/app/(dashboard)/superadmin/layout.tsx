import RoleGuard from "@/components/auth/role-guard";
import DashboardShell from "@/components/dashboard/dashboard-shell";
import { Role } from "@/types";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Super Admin console",
  description:
    "Crestmont University root access console for administrator and security management.",
};

export default function SuperAdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <RoleGuard roles={[Role.SUPER_ADMIN]}>
      <DashboardShell role={Role.SUPER_ADMIN}>{children}</DashboardShell>
    </RoleGuard>
  );
}
