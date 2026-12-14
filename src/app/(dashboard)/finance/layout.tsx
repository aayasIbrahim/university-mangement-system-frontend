import RoleGuard from "@/components/auth/role-guard";
import DashboardShell from "@/components/dashboard/dashboard-shell";
import { Role } from "@/types";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Finance dashboard",
  description: "Financial management workspace for finance administrators.",
};

export default function FinanceLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <RoleGuard roles={[Role.FINANCE_ADMIN]}>
      <DashboardShell role={Role.FINANCE_ADMIN}>{children}</DashboardShell>
    </RoleGuard>
  );
}
