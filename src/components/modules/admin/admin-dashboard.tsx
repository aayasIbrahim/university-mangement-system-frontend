"use client";

import { useGetAdminDashboardStats } from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import type { AdminUser } from "@/types";
import { ErrorState } from "@/components/states/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import { TableSkeleton } from "@/components/ui/table-skeleton";
import AdminAnalyticsSection from "./analytics/admin-analytics-section";

const formatNumber = (value: number | null | undefined) =>
  Number(value ?? 0).toLocaleString(undefined, {
    maximumFractionDigits: 2,
  });

const fullName = (user: AdminUser) =>
  [user.firstName, user.middleName, user.lastName].filter(Boolean).join(" ");

export default function AdminDashboardModule() {
  const { data, isPending, isError, error, refetch } =
    useGetAdminDashboardStats();
  const stats = data?.data;

  if (isError) {
    return (
      <section className="mx-auto max-w-6xl space-y-4">
        <Header />
        <ErrorState
          title="Unable to load dashboard statistics"
          message={getApiErrorMessage(
            error,
            "Unable to load dashboard statistics.",
          )}
          onRetry={() => void refetch()}
        />
      </section>
    );
  }

  const cards = [
    {
      label: "Users",
      value: formatNumber(stats?.users.total),
      description: "Active records across all user roles",
    },
    {
      label: "Invoices",
      value: formatNumber(stats?.invoices._count._all),
      description: `Billed total: ${formatNumber(stats?.invoices._sum.totalAmount)}`,
    },
    {
      label: "Payments verified",
      value: formatNumber(stats?.verifiedPayments._count._all),
      description: `Collected: ${formatNumber(stats?.verifiedPayments._sum.amountPaid)}`,
    },
    {
      label: "Outstanding balance",
      value: formatNumber(stats?.invoices._sum.dueAmount),
      description: `Paid against invoices: ${formatNumber(stats?.invoices._sum.paidAmount)}`,
    },
  ];

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <Header />
      <AdminAnalyticsSection />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <article
            key={card.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm font-medium text-slate-500">{card.label}</p>
            {isPending ? (
              <Skeleton className="mt-2 h-8 w-24" />
            ) : (
              <p className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
                {card.value}
              </p>
            )}
            {isPending ? (
              <Skeleton className="mt-2.5 h-3.5 w-40" />
            ) : (
              <p className="mt-2 text-xs leading-5 text-slate-500">
                {card.description}
              </p>
            )}
          </article>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900">
            Users by role
          </h2>
          {isPending ? (
            <div className="mt-4 space-y-3">
              {Array.from({ length: 4 }, (_, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-4"
                >
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-10" />
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {stats?.users.byRole.map(({ role, _count }) => (
                <div
                  key={role}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-slate-600">
                    {role.replaceAll("_", " ")}
                  </span>
                  <span className="font-semibold text-slate-900">
                    {_count._all.toLocaleString()}
                  </span>
                </div>
              ))}
              {stats?.users.byRole.length === 0 && (
                <p className="text-sm text-slate-500">No user records found.</p>
              )}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900">
            Users by status
          </h2>
          {isPending ? (
            <div className="mt-4 space-y-3">
              {Array.from({ length: 3 }, (_, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-4"
                >
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-10" />
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {stats?.users.byStatus.map(({ status, _count }) => (
                <div
                  key={status}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-slate-600">
                    {status.replaceAll("_", " ")}
                  </span>
                  <span className="font-semibold text-slate-900">
                    {_count._all.toLocaleString()}
                  </span>
                </div>
              ))}
              {stats?.users.byStatus.length === 0 && (
                <p className="text-sm text-slate-500">No user records found.</p>
              )}
            </div>
          )}
        </section>
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4">
          <h2 className="text-base font-semibold text-slate-900">
            Recently added users
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Email</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Created</th>
              </tr>
            </thead>
            <tbody>
              {isPending ? (
                <TableSkeleton columns={5} label="Loading recent users…" />
              ) : stats?.recentUsers.length ? (
                stats.recentUsers.map((user) => (
                  <tr key={user.id} className="border-t border-slate-100">
                    <td className="px-5 py-3 font-medium text-slate-900">
                      {fullName(user)}
                    </td>
                    <td className="px-5 py-3 text-slate-600">{user.email}</td>
                    <td className="px-5 py-3 text-slate-600">
                      {user.role.replaceAll("_", " ")}
                    </td>
                    <td className="px-5 py-3 text-slate-600">{user.status}</td>
                    <td className="px-5 py-3 text-slate-600">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-8 text-center text-slate-500"
                  >
                    No recent users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
}

function Header() {
  return (
    <header>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#176b5b]">
        Super admin workspace
      </p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
        Dashboard overview
      </h1>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        University-wide activity, finance totals, and account summaries.
      </p>
    </header>
  );
}
