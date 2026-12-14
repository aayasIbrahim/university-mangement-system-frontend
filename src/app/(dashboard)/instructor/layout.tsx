import RoleGuard from "@/components/auth/role-guard";
import DashboardShell from "@/components/dashboard/dashboard-shell";
import { Role } from "@/types";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Instructor dashboard",
  description: "Teaching workspace for university instructors.",
};

export default function InstructorLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <RoleGuard roles={[Role.INSTRUCTOR]}>
      <DashboardShell role={Role.INSTRUCTOR}>{children}</DashboardShell>
    </RoleGuard>
  );
}
