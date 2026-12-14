
"use client";

import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { DashboardSidebar } from "./dashboard-sidebar";
import type { ReactNode } from "react";
import type { Role } from "@/types";
import { DashboardHeader } from "./dashboard-header";

export default function DashboardShell({
  children,
  role,
}: {
  children: ReactNode;
  role: Role;
}) {
  return (
    <SidebarProvider className="min-h-svh bg-[#f5f8fa]">
      <DashboardSidebar role={role} />
      <SidebarInset className="min-h-svh bg-[#f5f8fa]">
        <DashboardHeader role={role} />
        <div className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-9">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}