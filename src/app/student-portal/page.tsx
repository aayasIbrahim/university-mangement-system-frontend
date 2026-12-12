"use client";

import {
  Bell,
  BookOpen,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  CreditCard,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Library,
  LogOut,
  Menu,
  MessageCircle,
  Search,
  Settings,
  Upload,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "My Profile", icon: UserRound },
  { label: "Courses", icon: BookOpen },
  { label: "Class Schedule", icon: CalendarDays },
  { label: "Attendance", icon: ClipboardCheck },
  { label: "Assignments", icon: FileText },
  { label: "Results", icon: GraduationCap },
  { label: "Library", icon: Library },
  { label: "Payments", icon: CreditCard },
  { label: "Messages", icon: MessageCircle },
] as const;

const schedule = [
  {
    time: "09:00 AM",
    title: "Advanced Algorithms",
    meta: "CS-302 · Room 204",
    tone: "bg-blue-500",
  },
  {
    time: "11:30 AM",
    title: "Database Systems",
    meta: "CS-310 · Lab 3",
    tone: "bg-violet-500",
  },
  {
    time: "02:00 PM",
    title: "Software Engineering",
    meta: "CS-330 · Room 118",
    tone: "bg-emerald-500",
  },
] as const;

const assignments = [
  { title: "Graph Theory Problem Set", course: "CS-302", due: "Today, 11:59 PM", status: "Urgent" },
  { title: "ER Diagram Design", course: "CS-310", due: "Dec 10, 2026", status: "Pending" },
  { title: "Sprint Planning Report", course: "CS-330", due: "Dec 12, 2026", status: "Pending" },
] as const;

function Sidebar({
  active,
  setActive,
  mobileOpen,
  closeMobile,
}: {
  active: string;
  setActive: (value: string) => void;
  mobileOpen: boolean;
  closeMobile: () => void;
}) {
  return (
    <>
      {mobileOpen ? (
        <button
          type="button"
          aria-label="Close navigation"
          className="fixed inset-0 z-40 bg-slate-950/35 lg:hidden"
          onClick={closeMobile}
        />
      ) : null}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-[76px] items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-3" aria-label="Crestmont University home">
            <span className="grid size-10 place-items-center rounded-xl bg-[#1762a7] text-white shadow-sm">
              <GraduationCap className="size-5" strokeWidth={1.8} />
            </span>
            <span>
              <span className="block text-[15px] font-bold leading-none text-slate-900">Crestmont</span>
              <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.24em] text-slate-400">University</span>
            </span>
          </Link>
          <button type="button" className="grid size-8 place-items-center rounded-md text-slate-500 lg:hidden" onClick={closeMobile}>
            <X className="size-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4" aria-label="Student portal navigation">
          <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Student Menu</p>
          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const selected = active === item.label;
              return (
                <button
                  type="button"
                  key={item.label}
                  onClick={() => {
                    setActive(item.label);
                    closeMobile();
                  }}
                  className={cn(
                    "flex h-10 w-full items-center gap-3 rounded-lg px-3 text-left text-[13px] font-semibold transition-colors",
                    selected
                      ? "bg-[#eef5fb] text-[#1762a7]"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900",
                  )}
                >
                  <Icon className="size-[18px]" strokeWidth={selected ? 2.2 : 1.8} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="border-t border-slate-100 p-3">
          <button type="button" className="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-[13px] font-semibold text-slate-500 hover:bg-slate-50">
            <Settings className="size-[18px]" />
            Settings
          </button>
          <Link href="/" className="mt-1 flex h-10 w-full items-center gap-3 rounded-lg px-3 text-[13px] font-semibold text-slate-500 hover:bg-red-50 hover:text-red-600">
            <LogOut className="size-[18px]" />
            Log out
          </Link>
        </div>
      </aside>
    </>
  );
}

export default function StudentPortalPage() {
  const [active, setActive] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-[#f6f8fb] text-slate-900">
      <Sidebar active={active} setActive={setActive} mobileOpen={mobileOpen} closeMobile={() => setMobileOpen(false)} />

      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open navigation"
              onClick={() => setMobileOpen(true)}
              className="grid size-9 place-items-center rounded-lg border border-slate-200 text-slate-600 lg:hidden"
            >
              <Menu className="size-5" />
            </button>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Student Portal</p>
              <p className="mt-0.5 text-[13px] font-semibold text-slate-700 sm:text-sm">
                {active === "Dashboard" ? "Good morning, Alex" : active}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <label className="hidden h-9 w-[220px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-slate-400 xl:flex">
              <Search className="size-4" />
              <span className="text-xs">Search</span>
            </label>
            <button type="button" aria-label="Notifications" className="relative grid size-9 place-items-center rounded-lg border border-slate-200 text-slate-500">
              <Bell className="size-[17px]" />
              <span className="absolute right-2 top-2 size-1.5 rounded-full bg-red-500 ring-2 ring-white" />
            </button>
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((value) => !value)}
                className="flex items-center gap-2 rounded-lg p-1 hover:bg-slate-50"
                aria-expanded={profileOpen}
              >
                <span className="grid size-8 place-items-center rounded-full bg-[#dbeafe] text-[11px] font-bold text-[#1762a7]">AR</span>
                <span className="hidden text-left sm:block">
                  <span className="block text-xs font-bold text-slate-800">Alex Rivera</span>
                  <span className="sr-only">Student</span>
                </span>
                <ChevronDown className="hidden size-3.5 text-slate-400 sm:block" />
              </button>
              {profileOpen ? (
                <div className="absolute right-0 top-12 w-44 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                  <button type="button" className="flex h-9 w-full items-center gap-2 rounded-md px-3 text-xs font-semibold text-slate-600 hover:bg-slate-50">
                    <UserRound className="size-4" /> View profile
                  </button>
                  <button type="button" className="flex h-9 w-full items-center gap-2 rounded-md px-3 text-xs font-semibold text-slate-600 hover:bg-slate-50">
                    <Settings className="size-4" /> Settings
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h1 className="text-[24px] font-bold tracking-tight text-slate-950 sm:text-[28px]">Student Dashboard</h1>
              <p className="mt-1 text-xs text-slate-500 sm:text-[13px]">Monday, December 7, 2026</p>
            </div>
            <button type="button" className="hidden h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold text-slate-600 shadow-sm sm:flex">
              Fall Semester 2026 <ChevronDown className="size-3.5" />
            </button>
          </div>

          <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              { label: "Current CGPA", value: "3.82", note: "+0.14 this semester", icon: GraduationCap, tone: "text-[#1762a7] bg-[#eaf3fb]" },
              { label: "Attendance", value: "92%", note: "Excellent", icon: ClipboardCheck, tone: "text-emerald-600 bg-emerald-50" },
              { label: "Credits Earned", value: "84", note: "of 128 required", icon: BookOpen, tone: "text-violet-600 bg-violet-50" },
              { label: "Pending Tasks", value: "3", note: "2 due this week", icon: FileText, tone: "text-amber-600 bg-amber-50" },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <article key={stat.label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[11px] font-semibold text-slate-400">{stat.label}</p>
                      <p className="mt-2 text-[26px] font-bold leading-none text-slate-900">{stat.value}</p>
                    </div>
                    <span className={cn("grid size-9 place-items-center rounded-lg", stat.tone)}>
                      <Icon className="size-[18px]" strokeWidth={1.8} />
                    </span>
                  </div>
                  <p className="mt-3 text-[10px] font-medium text-slate-400">{stat.note}</p>
                </article>
              );
            })}
          </section>

          <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.85fr)]">
            <section className="rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div>
                  <h2 className="text-[14px] font-bold text-slate-900">Today's Schedule</h2>
                  <p className="mt-1 text-[11px] text-slate-400">3 classes · 4 hours 30 minutes</p>
                </div>
                <button type="button" className="flex items-center gap-1 text-[11px] font-bold text-[#1762a7]">
                  View calendar <ChevronRight className="size-3.5" />
                </button>
              </div>
              <div className="divide-y divide-slate-100 px-5">
                {schedule.map((item) => (
                  <article key={item.title} className="flex items-center gap-3 py-4">
                    <div className={cn("h-11 w-1 shrink-0 rounded-full", item.tone)} />
                    <div className="w-[72px] shrink-0">
                      <p className="text-[11px] font-bold text-slate-700">{item.time}</p>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-bold text-slate-800">{item.title}</p>
                      <p className="mt-1 text-[10px] text-slate-400">{item.meta}</p>
                    </div>
                    <button type="button" aria-label={`Open ${item.title}`} className="grid size-8 place-items-center rounded-lg border border-slate-200 text-slate-400 hover:text-slate-700">
                      <ChevronRight className="size-4" />
                    </button>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div>
                  <h2 className="text-[14px] font-bold text-slate-900">Quick Actions</h2>
                  <p className="mt-1 text-[11px] text-slate-400">Frequently used tools</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 p-4">
                {[
                  { label: "View Courses", icon: BookOpen },
                  { label: "My Attendance", icon: ClipboardCheck },
                  { label: "Submit Work", icon: Upload },
                  { label: "Pay Fees", icon: CreditCard },
                ].map((action) => {
                  const Icon = action.icon;
                  return (
                    <button key={action.label} type="button" className="flex min-h-20 flex-col items-start justify-between rounded-lg border border-slate-100 bg-slate-50 p-3 text-left text-[11px] font-bold text-slate-700 transition-colors hover:border-[#d4e3f2] hover:bg-[#f4f8fc]">
                      <Icon className="size-[17px] text-[#1762a7]" />
                      {action.label}
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.85fr)]">
            <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div>
                  <h2 className="text-[14px] font-bold text-slate-900">Assignments</h2>
                  <p className="mt-1 text-[11px] text-slate-400">Upcoming deadlines</p>
                </div>
                <button type="button" className="text-[11px] font-bold text-[#1762a7]">View all</button>
              </div>
              <div className="divide-y divide-slate-100">
                {assignments.map((item) => (
                  <article key={item.title} className="flex items-center gap-3 px-5 py-3.5">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-slate-50 text-slate-400">
                      <FileText className="size-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] font-bold text-slate-800">{item.title}</p>
                      <p className="mt-1 text-[10px] text-slate-400">{item.course}</p>
                    </div>
                    <div className="hidden text-right sm:block">
                      <p className="flex items-center justify-end gap-1 text-[10px] font-semibold text-slate-500"><Clock3 className="size-3" />{item.due}</p>
                      <span className={cn("mt-1 inline-block rounded-full px-2 py-0.5 text-[9px] font-bold", item.status === "Urgent" ? "bg-red-50 text-red-600" : "bg-slate-100 text-slate-500")}>
                        {item.status}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-[14px] font-bold text-slate-900">Degree Progress</h2>
                  <p className="mt-1 text-[11px] text-slate-400">Bachelor of Computer Science</p>
                </div>
                <UsersRound className="size-4 text-slate-300" />
              </div>
              <div className="mt-5 flex items-center gap-5">
                <div className="relative grid size-24 shrink-0 place-items-center rounded-full" style={{ background: "conic-gradient(#1762a7 0deg 235deg, #edf1f5 235deg 360deg)" }}>
                  <div className="grid size-[76px] place-items-center rounded-full bg-white">
                    <div className="text-center">
                      <p className="text-xl font-bold text-slate-900">65%</p>
                      <p className="text-[9px] text-slate-400">Complete</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-2 text-[11px]">
                  <p className="flex justify-between gap-5"><span className="text-slate-400">Required</span><span className="font-bold">128 cr.</span></p>
                  <p className="flex justify-between gap-5"><span className="text-slate-400">Completed</span><span className="font-bold text-emerald-600">84 cr.</span></p>
                  <p className="flex justify-between gap-5"><span className="text-slate-400">Remaining</span><span className="font-bold">44 cr.</span></p>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
