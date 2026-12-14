import RoleGuard from "@/components/auth/role-guard";
import DashboardShell from "@/components/dashboard/dashboard-shell";
import { Role } from "@/types";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Student workspace",
  description: "Your courses, academic records, attendance, and account.",
};

export default function StudentLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <RoleGuard roles={[Role.STUDENT]}>
      <DashboardShell role={Role.STUDENT}>{children}</DashboardShell>
    </RoleGuard>
  );
}
