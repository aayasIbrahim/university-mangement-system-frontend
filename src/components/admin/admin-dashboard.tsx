"use client";

import {
  ArrowUpRight,
  BarChart3,
  Bell,
  BookOpen,
  ChevronDown,
  ClipboardCheck,
  ClipboardList,
  Clock3,
  Download,
  Fingerprint,
  GraduationCap,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  MoreHorizontal,
  ScrollText,
  Search,
  Settings,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  UserPlus,
  UsersRound,
  Wallet,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthLoading } from "@/components/auth/auth-loading";
import { roleLabel } from "@/lib/auth/constants";
import { portalPath } from "@/lib/auth/paths";
import { useAdminAuth } from "@/providers/admin-auth.provider";
import { cn } from "@/lib/utils";

const workspaceNav = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Students", icon: GraduationCap },
  { label: "Faculty", icon: UsersRound },
  { label: "Admissions", icon: ClipboardList },
  { label: "Courses", icon: BookOpen },
  { label: "Finance", icon: Wallet },
  { label: "Reports", icon: BarChart3 },
  { label: "Settings", icon: Settings },
] as const;

const governanceNav = [
  { label: "Admin Accounts", icon: ShieldCheck },
  { label: "Access Control", icon: KeyRound },
  { label: "Audit Logs", icon: ScrollText },
] as const;

const stats = [
  {
    label: "Total students",
    value: "12,480",
    change: "+4.6%",
    note: "vs. last term",
    icon: GraduationCap,
    tone: "bg-[#eaf3fb] text-[#1762a7]",
  },
  {
    label: "Active faculty",
    value: "842",
    change: "+1.2%",
    note: "24 open positions",
    icon: UsersRound,
    tone: "bg-violet-50 text-violet-600",
  },
  {
    label: "Applications",
    value: "3,214",
    change: "+412",
    note: "new this week",
    icon: ClipboardList,
    tone: "bg-amber-50 text-amber-600",
  },
  {
    label: "Tuition collected",
    value: "$4.82M",
    change: "92%",
    note: "of fall target",
    icon: Wallet,
    tone: "bg-emerald-50 text-emerald-600",
  },
] as const;

const faculties = [
  { label: "Engineering", value: 88, students: "3,204" },
  { label: "Business", value: 74, students: "2,688" },
  { label: "Arts & Sci.", value: 63, students: "2,291" },
  { label: "Health", value: 57, students: "2,074" },
  { label: "Law", value: 42, students: "1,527" },
  { label: "Education", value: 34, students: "696" },
] as const;

const approvals = [
  {
    label: "Transfer credit reviews",
    detail: "Fall 2026 intake",
    count: 18,
    tone: "bg-amber-50 text-amber-600",
    icon: ClipboardCheck,
  },
  {
    label: "Faculty leave requests",
    detail: "Awaiting registrar sign-off",
    count: 6,
    tone: "bg-violet-50 text-violet-600",
    icon: UsersRound,
  },
  {
    label: "Scholarship appeals",
    detail: "Financial aid committee",
    count: 11,
    tone: "bg-[#eaf3fb] text-[#1762a7]",
    icon: Wallet,
  },
] as const;

const applications = [
  {
    name: "Sofia Nguyen",
    email: "s.nguyen@email.com",
    program: "BSc Computer Science",
    submitted: "Today, 09:42",
    status: "Review",
  },
  {
    name: "Daniel Okafor",
    email: "d.okafor@email.com",
    program: "MBA · Finance",
    submitted: "Today, 08:15",
    status: "Approved",
  },
  {
    name: "Priya Raman",
    email: "p.raman@email.com",
    program: "BA Political Science",
    submitted: "Yesterday, 16:20",
    status: "Pending",
  },
  {
    name: "Liam Fischer",
    email: "l.fischer@email.com",
    program: "MSc Public Health",
    submitted: "Yesterday, 14:05",
    status: "Waitlisted",
  },
] as const;

const auditEvents = [
  {
    actor: "Amelia Hart",
    action: "updated the role for J. Okafor to Finance Admin",
    time: "12 min ago",
    initials: "AH",
    tone: "bg-[#eaf3fb] text-[#1762a7]",
  },
  {
    actor: "Marcus Vale",
    action: "rotated the Super Admin access key",
    time: "1 hr ago",
    initials: "MV",
    tone: "bg-amber-50 text-amber-700",
  },
  {
    actor: "Amelia Hart",
    action: "suspended a staff account pending review",
    time: "3 hrs ago",
    initials: "AH",
    tone: "bg-[#eaf3fb] text-[#1762a7]",
  },
  {
    actor: "System",
    action: "blocked 14 failed sign-in attempts from one device",
    time: "5 hrs ago",
    initials: "SY",
    tone: "bg-slate-100 text-slate-600",
  },
] as const;

const quickActions = [
  { label: "Add a student", icon: UserPlus },
  { label: "Review applications", icon: ClipboardCheck },
  { label: "Publish announcement", icon: Megaphone },
  { label: "Export finance report", icon: Download },
] as const;

const statusStyles: Record<string, string> = {
  Review: "bg-amber-50 text-amber-700",
  Approved: "bg-emerald-50 text-emerald-700",
  Pending: "bg-slate-100 text-slate-600",
  Waitlisted: "bg-violet-50 text-violet-700",
};

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function StatCards() {
  return (
    <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <article
            key={stat.label}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:p-5"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-[11px] font-semibold text-slate-400">
                  {stat.label}
                </p>
                <p className="mt-2 text-[24px] font-bold leading-none tracking-tight text-slate-900 sm:text-[26px]">
                  {stat.value}
                </p>
              </div>
              <span
                className={cn(
                  "grid size-9 shrink-0 place-items-center rounded-lg",
                  stat.tone,
                )}
              >
                <Icon className="size-[18px]" strokeWidth={1.8} />
              </span>
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-[10px] font-medium text-slate-400">
              <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-1.5 py-0.5 font-bold text-emerald-600">
                <TrendingUp className="size-2.5" aria-hidden="true" />
                {stat.change}
              </span>
              {stat.note}
            </p>
          </article>
        );
      })}
    </section>
  );
}

function EnrolmentCard() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-[14px] font-bold text-slate-900">
            Enrolment by faculty
          </h2>
          <p className="mt-1 text-[11px] text-slate-400">
            Fall semester 2026 · 12,480 students
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-600">
          <TrendingUp className="size-3" aria-hidden="true" />
          4.6%
        </span>
      </div>

      <div className="mt-6 flex h-40 items-end gap-2.5 sm:gap-4">
        {faculties.map((faculty) => (
          <div
            key={faculty.label}
            className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
          >
            <span className="text-[9px] font-bold text-slate-500">
              {faculty.students}
            </span>
            <div
              className="w-full rounded-t-md bg-gradient-to-t from-[#1762a7] to-[#6eaddf] transition-opacity hover:opacity-80"
              style={{ height: `${faculty.value}%` }}
              title={`${faculty.label}: ${faculty.students} students`}
            />
          </div>
        ))}
      </div>

      <div className="mt-3 flex gap-2.5 border-t border-slate-100 pt-3 sm:gap-4">
        {faculties.map((faculty) => (
          <p
            key={faculty.label}
            className="flex-1 truncate text-center text-[9px] font-semibold text-slate-400"
          >
            {faculty.label}
          </p>
        ))}
      </div>
    </section>
  );
}

function ApprovalsCard() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-[14px] font-bold text-slate-900">
            Pending approvals
          </h2>
          <p className="mt-1 text-[11px] text-slate-400">
            35 items need your attention
          </p>
        </div>
        <Clock3 className="size-4 text-slate-300" aria-hidden="true" />
      </div>

      <div className="mt-4 space-y-2">
        {approvals.map((approval) => {
          const Icon = approval.icon;
          return (
            <button
              key={approval.label}
              type="button"
              className="group flex w-full items-center gap-3 rounded-lg border border-slate-100 bg-slate-50/60 p-2.5 text-left transition-colors hover:border-[#d4e3f2] hover:bg-[#f6fafe]"
            >
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-lg",
                  approval.tone,
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[11px] font-bold text-slate-700">
                  {approval.label}
                </span>
                <span className="mt-0.5 block truncate text-[9px] text-slate-400">
                  {approval.detail}
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-1.5">
                <span className="rounded-full bg-white px-1.5 py-0.5 text-[9px] font-bold text-slate-600 ring-1 ring-slate-200">
                  {approval.count}
                </span>
                <ArrowUpRight className="size-3.5 text-slate-300 transition-colors group-hover:text-[#1762a7]" />
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className="mt-3 flex h-8 w-full items-center justify-center rounded-lg border border-slate-200 text-[10px] font-bold text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-800"
      >
        View approval queue
      </button>
    </section>
  );
}

function ApplicationsCard() {
  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-5 py-4">
        <div>
          <h2 className="text-[14px] font-bold text-slate-900">
            Recent applications
          </h2>
          <p className="mt-1 text-[11px] text-slate-400">
            Latest submissions across all programmes
          </p>
        </div>
        <button
          type="button"
          className="text-[11px] font-bold text-[#1762a7] hover:underline"
        >
          View all
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/60 text-[9px] uppercase tracking-[0.12em] text-slate-400">
              <th className="px-5 py-2.5 font-bold">Applicant</th>
              <th className="px-3 py-2.5 font-bold">Programme</th>
              <th className="px-3 py-2.5 font-bold">Submitted</th>
              <th className="px-3 py-2.5 font-bold">Status</th>
              <th className="px-5 py-2.5">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {applications.map((application) => (
              <tr key={application.email} className="group">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#eaf3fb] text-[10px] font-bold text-[#1762a7]">
                      {initials(application.name)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-bold text-slate-800">
                        {application.name}
                      </p>
                      <p className="mt-0.5 truncate text-[9px] text-slate-400">
                        {application.email}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3 text-[10px] font-medium text-slate-500">
                  {application.program}
                </td>
                <td className="px-3 py-3 text-[10px] text-slate-400">
                  {application.submitted}
                </td>
                <td className="px-3 py-3">
                  <span
                    className={cn(
                      "inline-block rounded-full px-2 py-0.5 text-[9px] font-bold",
                      statusStyles[application.status],
                    )}
                  >
                    {application.status}
                  </span>
                </td>
                <td className="px-5 py-3 text-right">
                  <button
                    type="button"
                    aria-label={`Open application for ${application.name}`}
                    className="grid size-7 place-items-center rounded-md text-slate-300 transition-colors hover:bg-slate-100 hover:text-slate-600"
                  >
                    <MoreHorizontal className="size-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function QuickActionsCard() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
      <div>
        <h2 className="text-[14px] font-bold text-slate-900">Quick actions</h2>
        <p className="mt-1 text-[11px] text-slate-400">
          Frequent administrator tasks
        </p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.label}
              type="button"
              className="flex min-h-[78px] flex-col items-start justify-between rounded-lg border border-slate-100 bg-slate-50 p-3 text-left text-[10px] font-bold text-slate-700 transition-colors hover:border-[#d4e3f2] hover:bg-[#f4f8fc]"
            >
              <Icon className="size-[17px] text-[#1762a7]" aria-hidden="true" />
              {action.label}
            </button>
          );
        })}
      </div>
      <div className="mt-4 rounded-lg border border-slate-100 bg-slate-50 p-3">
        <p className="flex items-center gap-1.5 text-[10px] font-bold text-slate-600">
          <Fingerprint className="size-3.5 text-[#1762a7]" aria-hidden="true" />
          Security health
        </p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full w-[94%] rounded-full bg-emerald-500" />
        </div>
        <p className="mt-1.5 text-[9px] text-slate-400">
          94% · 2 staff accounts need 2FA
        </p>
      </div>
    </section>
  );
}

function AuditCard() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-[14px] font-bold text-slate-900">
            Administrator activity
          </h2>
          <p className="mt-1 text-[11px] text-slate-400">
            Latest entries in the audit stream
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-bold text-emerald-600">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Live
        </span>
      </div>

      <ul className="mt-4 space-y-3">
        {auditEvents.map((event) => (
          <li key={`${event.actor}-${event.time}`} className="flex gap-2.5">
            <span
              className={cn(
                "grid size-7 shrink-0 place-items-center rounded-full text-[9px] font-bold",
                event.tone,
              )}
            >
              {event.initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] leading-relaxed text-slate-500">
                <span className="font-bold text-slate-800">{event.actor}</span>{" "}
                {event.action}
              </p>
              <p className="mt-0.5 text-[9px] text-slate-400">{event.time}</p>
            </div>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="mt-4 flex h-8 w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 text-[10px] font-bold text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-800"
      >
        <ScrollText className="size-3.5" aria-hidden="true" />
        Open audit logs
      </button>
    </section>
  );
}

function Overview({ isSuper }: { isSuper: boolean }) {
  return (
    <>
      {isSuper ? (
        <div className="mb-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-amber-100 text-amber-700">
            <ShieldAlert className="size-[18px]" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-bold text-amber-900">
              Root access is active
            </p>
            <p className="mt-0.5 text-[10px] leading-relaxed text-amber-700">
              You can manage administrators, roles, and security settings. Every
              action is recorded in the audit log with your account ID.
            </p>
          </div>
          <span className="hidden shrink-0 rounded-full border border-amber-300 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-amber-700 sm:inline">
            Audited
          </span>
        </div>
      ) : null}

      <StatCards />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.85fr)]">
        <EnrolmentCard />
        <ApprovalsCard />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.85fr)]">
        <ApplicationsCard />
        {isSuper ? <AuditCard /> : <QuickActionsCard />}
      </div>
    </>
  );
}

function ModulePlaceholder({
  label,
  onBack,
}: {
  label: string;
  onBack: () => void;
}) {
  return (
    <div className="grid min-h-[420px] place-items-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
      <div className="max-w-sm">
        <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#eaf3fb] text-[#1762a7]">
          <LayoutDashboard className="size-5" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-lg font-bold text-slate-900">
          {label} workspace
        </h2>
        <p className="mt-2 text-[12px] leading-relaxed text-slate-500">
          This module is scaffolded and ready to connect to your API. The
          authentication, role guard, and navigation are already wired.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="mt-5 inline-flex h-9 items-center justify-center rounded-lg bg-[#1762a7] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#12558f]"
        >
          Back to overview
        </button>
      </div>
    </div>
  );
}

export function AdminDashboard() {
  const { user, logout } = useAdminAuth();
  const router = useRouter();
  const [active, setActive] = useState("Overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  if (!user) {
    return <AuthLoading label="Loading your console…" />;
  }

  const isSuper = user.role === "superadmin";
  const role = user.role;

  async function handleLogout() {
    setSigningOut(true);
    await logout();
    router.replace(portalPath(role, "login"));
  }

  return (
    <div className="min-h-dvh bg-[#f4f7fb] text-slate-900">
      {mobileOpen ? (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
        />
      ) : null}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col bg-[#0a233b] transition-transform duration-300 lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-[76px] shrink-0 items-center justify-between px-5">
          <Link
            href="/"
            className="flex items-center gap-2.5"
            aria-label="Crestmont University home"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-white/10 text-white ring-1 ring-white/10">
              <GraduationCap className="size-[18px]" strokeWidth={1.8} />
            </span>
            <span className="leading-none">
              <span className="block font-heading text-[16px] font-semibold text-white">
                Crestmont
              </span>
              <span className="mt-1 block text-[8px] font-semibold uppercase tracking-[0.24em] text-white/45">
                {isSuper ? "Root Console" : "Admin Console"}
              </span>
            </span>
          </Link>
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
            className="grid size-8 place-items-center rounded-md text-white/60 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav
          className="flex-1 overflow-y-auto px-3 py-3"
          aria-label="Administration navigation"
        >
          <p className="mb-2 px-3 text-[9px] font-bold uppercase tracking-[0.18em] text-white/35">
            Workspace
          </p>
          <div className="space-y-1">
            {workspaceNav.map((item) => {
              const Icon = item.icon;
              const selected = active === item.label;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setActive(item.label);
                    setMobileOpen(false);
                  }}
                  className={cn(
                    "relative flex h-9 w-full items-center gap-3 rounded-lg px-3 text-left text-[12px] font-semibold transition-colors",
                    selected
                      ? "bg-white/10 text-white"
                      : "text-white/55 hover:bg-white/5 hover:text-white/90",
                  )}
                >
                  {selected ? (
                    <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-gold" />
                  ) : null}
                  <Icon
                    className={cn(
                      "size-[17px]",
                      selected ? "text-gold" : "text-white/40",
                    )}
                    strokeWidth={selected ? 2.2 : 1.8}
                  />
                  {item.label}
                </button>
              );
            })}
          </div>

          {isSuper ? (
            <>
              <p className="mb-2 mt-6 px-3 text-[9px] font-bold uppercase tracking-[0.18em] text-white/35">
                Governance
              </p>
              <div className="space-y-1">
                {governanceNav.map((item) => {
                  const Icon = item.icon;
                  const selected = active === item.label;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        setActive(item.label);
                        setMobileOpen(false);
                      }}
                      className={cn(
                        "relative flex h-9 w-full items-center gap-3 rounded-lg px-3 text-left text-[12px] font-semibold transition-colors",
                        selected
                          ? "bg-white/10 text-white"
                          : "text-white/55 hover:bg-white/5 hover:text-white/90",
                      )}
                    >
                      {selected ? (
                        <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-gold" />
                      ) : null}
                      <Icon
                        className={cn(
                          "size-[17px]",
                          selected ? "text-gold" : "text-white/40",
                        )}
                        strokeWidth={selected ? 2.2 : 1.8}
                      />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </>
          ) : null}
        </nav>

        <div className="shrink-0 border-t border-white/10 p-3">
          <div className="flex items-center gap-2.5 rounded-lg bg-white/5 p-2.5">
            <span
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full text-[10px] font-bold",
                isSuper
                  ? "bg-amber-400/20 text-amber-200"
                  : "bg-white/10 text-white",
              )}
            >
              {initials(user.name)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[11px] font-bold text-white">
                {user.name}
              </span>
              <span className="mt-0.5 block truncate text-[9px] text-white/45">
                {roleLabel(user.role)}
              </span>
            </span>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={signingOut}
            className="mt-2 flex h-9 w-full items-center gap-3 rounded-lg px-3 text-left text-[11px] font-semibold text-white/55 transition-colors hover:bg-red-500/10 hover:text-red-300 disabled:opacity-60"
          >
            <LogOut className="size-4" aria-hidden="true" />
            {signingOut ? "Signing out…" : "Sign out"}
          </button>
        </div>
      </aside>

      <div className="lg:pl-[264px]">
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              aria-label="Open navigation"
              onClick={() => setMobileOpen(true)}
              className="grid size-9 shrink-0 place-items-center rounded-lg border border-slate-200 text-slate-600 lg:hidden"
            >
              <Menu className="size-5" />
            </button>
            <div className="min-w-0">
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">
                {isSuper ? "Super Admin Console" : "Administrator Console"}
              </p>
              <p className="mt-0.5 truncate text-[12px] font-semibold text-slate-700 sm:text-[13px]">
                {active}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden h-9 w-[220px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-slate-400 xl:flex">
              <Search className="size-4" aria-hidden="true" />
              <span className="text-[11px]">Search students, staff…</span>
            </div>
            <button
              type="button"
              aria-label="Notifications"
              className="relative grid size-9 place-items-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50"
            >
              <Bell className="size-[17px]" />
              <span className="absolute right-2 top-2 size-1.5 rounded-full bg-red-500 ring-2 ring-white" />
            </button>
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((value) => !value)}
                aria-expanded={profileOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2 rounded-lg p-1 transition-colors hover:bg-slate-50"
              >
                <span
                  className={cn(
                    "grid size-8 place-items-center rounded-full text-[10px] font-bold",
                    isSuper
                      ? "bg-amber-100 text-amber-700"
                      : "bg-[#dbeafe] text-[#1762a7]",
                  )}
                >
                  {initials(user.name)}
                </span>
                <span className="hidden text-left sm:block">
                  <span className="block max-w-[120px] truncate text-[11px] font-bold text-slate-800">
                    {user.name}
                  </span>
                  <span className="mt-0.5 block text-[9px] text-slate-400">
                    {roleLabel(user.role)}
                  </span>
                </span>
                <ChevronDown className="hidden size-3.5 text-slate-400 sm:block" />
              </button>

              {profileOpen ? (
                <div
                  role="menu"
                  className="absolute right-0 top-11 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10"
                >
                  <div className="border-b border-slate-100 px-2.5 pb-2.5 pt-1">
                    <p className="truncate text-[11px] font-bold text-slate-800">
                      {user.name}
                    </p>
                    <p className="mt-0.5 truncate text-[10px] text-slate-400">
                      {user.email}
                    </p>
                    <span
                      className={cn(
                        "mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold",
                        isSuper
                          ? "bg-amber-50 text-amber-700"
                          : "bg-[#eaf3fb] text-[#1762a7]",
                      )}
                    >
                      {isSuper ? (
                        <ShieldCheck className="size-2.5" />
                      ) : (
                        <ClipboardCheck className="size-2.5" />
                      )}
                      {roleLabel(user.role)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActive("Settings");
                      setProfileOpen(false);
                    }}
                    className="mt-1 flex h-9 w-full items-center gap-2 rounded-md px-2.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    <Settings className="size-4" aria-hidden="true" />
                    Account settings
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={signingOut}
                    className="flex h-9 w-full items-center gap-2 rounded-md px-2.5 text-[11px] font-semibold text-red-600 hover:bg-red-50 disabled:opacity-60"
                  >
                    <LogOut className="size-4" aria-hidden="true" />
                    {signingOut ? "Signing out…" : "Sign out"}
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1320px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {active === "Overview" ? (
            <>
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h1 className="text-[22px] font-bold tracking-tight text-slate-950 sm:text-[26px]">
                    Good morning, {user.name.split(" ")[0]}
                  </h1>
                  <p className="mt-1 text-[11px] text-slate-500 sm:text-[12px]">
                    Here&apos;s what&apos;s happening across the university
                    today.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-[10px] font-semibold text-slate-500">
                    <Clock3
                      className="size-3.5 text-slate-400"
                      aria-hidden="true"
                    />
                    Saturday, December 12, 2026
                  </span>
                  <button
                    type="button"
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#1762a7] px-3 text-[10px] font-bold text-white shadow-sm shadow-[#1762a7]/20 transition-colors hover:bg-[#12558f]"
                  >
                    <Download className="size-3.5" aria-hidden="true" />
                    Export
                  </button>
                </div>
              </div>

              <Overview isSuper={isSuper} />
            </>
          ) : (
            <ModulePlaceholder
              label={active}
              onBack={() => setActive("Overview")}
            />
          )}
        </main>
      </div>
    </div>
  );
}
