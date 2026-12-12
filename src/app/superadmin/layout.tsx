import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AdminGuard } from "@/components/auth/admin-guard";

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
    <AdminGuard
      allowedRoles={["superadmin"]}
      loginPath="/superadmin/login"
      fallbackPath="/admin"
    >
      {children}
    </AdminGuard>
  );
}
