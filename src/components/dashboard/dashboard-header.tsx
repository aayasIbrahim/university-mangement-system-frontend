"use client";

import { LogOut } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  adminRoutes,
  departmentAdminRoutes,
  financeAdminRoutes,
  instructorRoutes,
  registrarRoutes,
  studentRoutes,
} from "@/routes";
import type { Role, SidebarItems } from "@/types";
import { usePathname, useRouter } from "next/navigation";
import { useLogout } from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

const routesByRole: Partial<Record<Role, SidebarItems>> = {
  STUDENT: studentRoutes,
  INSTRUCTOR: instructorRoutes,
  DEPARTMENT_ADMIN: departmentAdminRoutes,
  REGISTRAR: registrarRoutes,
  FINANCE_ADMIN: financeAdminRoutes,
  SUPER_ADMIN: adminRoutes,
};

const roleLabels: Record<Role, string> = {
  STUDENT: "Student",
  INSTRUCTOR: "Instructor",
  DEPARTMENT_ADMIN: "Department admin",
  REGISTRAR: "Registrar",
  FINANCE_ADMIN: "Finance admin",
  SUPER_ADMIN: "Super admin",
};

const roleInitials: Record<Role, string> = {
  STUDENT: "ST",
  INSTRUCTOR: "IN",
  DEPARTMENT_ADMIN: "DA",
  REGISTRAR: "RG",
  FINANCE_ADMIN: "FA",
  SUPER_ADMIN: "SA",
};

export function DashboardHeader({ role }: { role: Role }) {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useLogout();
  const routes = routesByRole[role] ?? [];
  const currentPage = routes
    .flatMap((group) => group.items)
    .find(
      (item) =>
        pathname === item.url ||
        (item.url !== routes[0]?.items[0]?.url &&
          pathname.startsWith(`${item.url}/`)),
    );
  const title = currentPage?.title ?? "Overview";

  const handleLogout = async () => {
    try {
      await logout.mutateAsync();
      router.replace("/login");
      router.refresh();
    } catch (error) {
      toast.add({
        title: "Unable to log out",
        description: getApiErrorMessage(error, "Please try again."),
        type: "error",
      });
    }
  };

  return (
    <header className="sticky top-0 z-20 flex h-[68px] shrink-0 items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-9">
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <SidebarTrigger className="size-9 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50" />
        <span className="h-8 w-px bg-slate-200" aria-hidden="true" />
        <div className="min-w-0">
          <p className="hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 sm:block">
            Crestmont University
          </p>
          <h1 className="truncate text-sm font-semibold text-slate-900 sm:mt-0.5 sm:text-base">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 py-1 pl-1 pr-3 sm:gap-2.5 sm:pr-3.5">
          <span className="grid size-8 place-items-center rounded-full bg-[#e5f1eb] text-[11px] font-bold text-[#176b5b]">
            {roleInitials[role]}
          </span>
          <span className="hidden text-xs font-semibold text-slate-700 sm:block">
            {roleLabels[role]}
          </span>
        </div>
        <Button
          type="button"
          variant="outline"
          disabled={logout.isPending}
          onClick={() => void handleLogout()}
          aria-label="Log out"
          title="Log out"
          className="h-9 gap-1.5 px-2.5 sm:px-3"
        >
          <LogOut aria-hidden="true" className="size-4" />
          <span className="hidden sm:inline">
            {logout.isPending ? "Logging out…" : "Log out"}
          </span>
        </Button>
      </div>
    </header>
  );
}
