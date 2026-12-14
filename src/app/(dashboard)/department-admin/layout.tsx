import RoleGuard from "@/components/auth/role-guard";
import DashboardShell from "@/components/dashboard/dashboard-shell";
import { Role } from "@/types";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Department admin dashboard",
  description: "Academic management workspace for department administrators.",
};

export default function DepartmentAdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <RoleGuard roles={[Role.DEPARTMENT_ADMIN]}>
      <DashboardShell role={Role.DEPARTMENT_ADMIN}>{children}</DashboardShell>
    </RoleGuard>
  );
}
