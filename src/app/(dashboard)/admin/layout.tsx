import RoleGuard from "@/components/auth/role-guard";
import DashboardShell from "@/components/dashboard/dashboard-shell";
import { Role } from "@/types";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Admin dashboard",
  description: "University management dashboard for super administrators.",
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <RoleGuard roles={[Role.SUPER_ADMIN]}>
      <DashboardShell role={Role.SUPER_ADMIN}>{children}</DashboardShell>
    </RoleGuard>
  );
}
