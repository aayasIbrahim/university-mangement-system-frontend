import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AdminGuard } from "@/components/auth/admin-guard";

export const metadata: Metadata = {
  title: "Administrator console",
  description:
    "Crestmont University administration console for staff operations.",
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <AdminGuard allowedRoles={["admin", "superadmin"]} loginPath="/login">
      {children}
    </AdminGuard>
  );
}
