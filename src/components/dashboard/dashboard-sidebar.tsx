"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { GraduationCap } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  adminRoutes,
  departmentAdminRoutes,
  financeAdminRoutes,
  instructorRoutes,
  registrarRoutes,
  studentRoutes,
} from "@/routes";
import { Role, type SidebarItems } from "@/types";

const sidebarRoutes: Partial<Record<Role, SidebarItems>> = {
  SUPER_ADMIN: adminRoutes,
  REGISTRAR: registrarRoutes,
  DEPARTMENT_ADMIN: departmentAdminRoutes,
  FINANCE_ADMIN: financeAdminRoutes,
  INSTRUCTOR: instructorRoutes,
  STUDENT: studentRoutes,
};

export function DashboardSidebar({ role }: { role: Role }) {
  const pathname = usePathname();
  const routes: SidebarItems = sidebarRoutes[role] || [];
  const overviewUrl = routes[0]?.items[0]?.url;

  return (
    <Sidebar collapsible="icon" className="border-r border-slate-200 bg-white">
      <SidebarHeader className="border-b border-slate-100 px-4 py-5 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-2">
        <Link
          href={overviewUrl ?? "/"}
          className="flex min-w-0 items-center gap-3"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#176b5b] text-white shadow-sm shadow-[#176b5b]/20">
            <GraduationCap className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 group-data-[collapsible=icon]:hidden">
            <span className="block truncate text-sm font-bold tracking-tight text-slate-900">
              Crestmont
            </span>
            <span className="mt-0.5 block truncate text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              University
            </span>
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-2 py-4">
        {routes.map((item) => (
          <SidebarGroup key={item.title} className="px-1 py-2">
            <SidebarGroupLabel className="px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400 group-data-[collapsible=icon]:-mt-8">
              {item.title}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-1">
                {item.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      isActive={
                        pathname === item.url ||
                        (item.url !== overviewUrl &&
                          pathname.startsWith(`${item.url}/`))
                      }
                      tooltip={item.title}
                      className="h-10 rounded-xl px-3 text-[13px] font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-950 data-active:bg-[#eaf4ef] data-active:text-[#176b5b] data-active:font-semibold"
                      render={<Link href={item.url} />}
                    >
                      {item.icon && <item.icon aria-hidden="true" />}
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t border-slate-100 p-4 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-2">
        <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-2">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white text-[#176b5b] shadow-sm">
            <GraduationCap className="size-4" aria-hidden="true" />
          </span>
          <span className="min-w-0 group-data-[collapsible=icon]:hidden">
            <span className="block truncate text-xs font-semibold text-slate-800">
              {role === Role.STUDENT ? "Student workspace" : "Admin workspace"}
            </span>
            <span className="mt-0.5 block truncate text-[10px] text-slate-500">
              Crestmont University
            </span>
          </span>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
