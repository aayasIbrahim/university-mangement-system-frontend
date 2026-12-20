"use client";

import { useGetAdminAnalytics, useUrlState } from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import type { AdminAnalytics, AnalyticsPeriod } from "@/types";
import { ErrorState } from "@/components/states/error-state";
import { SelectField } from "@/components/ui/select-field";
import { Skeleton } from "@/components/ui/skeleton";
import AnalyticsMetric from "./analytics-metric";
import AnalyticsStatusDistribution from "./analytics-status-distribution";
import AnalyticsTrendChart, { type AnalyticsSeries } from "./analytics-trend-chart";

const periodOptions = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
  { value: "12m", label: "Last 12 months" },
] as const;

const activitySeries = [
  { key: "users", label: "New users", color: "#176b5b" },
  { key: "applications", label: "Applications", color: "#2563eb" },
  { key: "enrollments", label: "Enrollments", color: "#9333ea" },
  { key: "payments", label: "Payments", color: "#ea580c" },
] as const satisfies readonly AnalyticsSeries[];

function isAnalyticsPeriod(value: string): value is AnalyticsPeriod {
  return periodOptions.some((option) => option.value === value);
}

const ANALYTICS_URL_DEFAULTS = { period: "30d" };

export default function AdminAnalyticsSection() {
  const [urlState, setUrlState] = useUrlState(ANALYTICS_URL_DEFAULTS);
  const period: AnalyticsPeriod = isAnalyticsPeriod(urlState.period)
    ? urlState.period
    : "30d";
  const setPeriod = (nextPeriod: AnalyticsPeriod) =>
    setUrlState({ period: nextPeriod });
  const {
    data: response,
    isPending,
    isError,
    error,
    refetch,
  } = useGetAdminAnalytics(period);

  return (
    <AnalyticsContent
      period={period}
      onPeriodChange={setPeriod}
      analytics={response?.data}
      isPending={isPending}
      onRetry={() => void refetch()}
      errorMessage={
        isError
          ? getApiErrorMessage(error, "Unable to load analytics.")
          : undefined
      }
    />
  );
}

function AnalyticsContent({
  period,
  onPeriodChange,
  analytics,
  isPending,
  errorMessage,
  onRetry,
}: {
  period: AnalyticsPeriod;
  onPeriodChange: (period: AnalyticsPeriod) => void;
  analytics?: AdminAnalytics;
  isPending: boolean;
  errorMessage?: string;
  onRetry?: () => void;
}) {
  const totals = (analytics?.timeSeries ?? []).reduce(
    (result, bucket) => ({
      users: result.users + bucket.users,
      applications: result.applications + bucket.applications,
      enrollments: result.enrollments + bucket.enrollments,
      payments: result.payments + bucket.payments,
      revenue: result.revenue + bucket.revenue,
    }),
    { users: 0, applications: 0, enrollments: 0, payments: 0, revenue: 0 },
  );

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            University analytics
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Activity and verified payment trends for the selected period.
          </p>
        </div>
        <SelectField
          value={period}
          options={periodOptions}
          placeholder="Select period"
          onValueChange={(value) => {
            if (isAnalyticsPeriod(value)) onPeriodChange(value);
          }}
          aria-label="Analytics period"
          triggerClassName="w-full sm:w-48"
        />
      </div>

      {errorMessage ? (
        <ErrorState
          compact
          title="Unable to load analytics"
          message={errorMessage}
          onRetry={onRetry}
        />
      ) : isPending ? (
        <div aria-label="Loading analytics" className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {Array.from({ length: 5 }, (_, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-200 p-4"
              >
                <Skeleton className="h-3.5 w-20" />
                <Skeleton className="mt-3 h-7 w-24" />
              </div>
            ))}
          </div>
          <div className="grid gap-5 xl:grid-cols-2">
            <Skeleton className="h-64 rounded-xl" />
            <Skeleton className="h-64 rounded-xl" />
          </div>
        </div>
      ) : analytics ? (
        <AnalyticsDashboard analytics={analytics} totals={totals} />
      ) : null}
    </section>
  );
}

function AnalyticsDashboard({
  analytics,
  totals,
}: {
  analytics: AdminAnalytics;
  totals: {
    users: number;
    applications: number;
    enrollments: number;
    payments: number;
    revenue: number;
  };
}) {
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <AnalyticsMetric label="New users" value={totals.users} />
        <AnalyticsMetric label="Applications" value={totals.applications} />
        <AnalyticsMetric label="Enrollments" value={totals.enrollments} />
        <AnalyticsMetric label="Payments" value={totals.payments} />
        <AnalyticsMetric
          label="Verified revenue"
          value={totals.revenue}
          decimal
        />
      </div>

      {analytics.timeSeries.length === 0 ? (
        <p className="rounded-xl bg-slate-50 p-6 text-center text-sm text-slate-500">
          No analytics data is available for this period.
        </p>
      ) : (
        <div className="grid gap-5 xl:grid-cols-2">
          <AnalyticsTrendChart
            title="Activity"
            data={analytics.timeSeries}
            series={activitySeries}
          />
          <AnalyticsTrendChart
            title="Verified revenue"
            data={analytics.timeSeries}
            series={[{ key: "revenue", label: "Revenue", color: "#176b5b" }]}
          />
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-3">
        <AnalyticsStatusDistribution
          title="Invoices by status"
          items={analytics.distributions.invoiceStatus}
        />
        <AnalyticsStatusDistribution
          title="Applications by status"
          items={analytics.distributions.applicationStatus}
        />
        <AnalyticsStatusDistribution
          title="Enrollments by status"
          items={analytics.distributions.enrollmentStatus}
        />
      </div>
    </>
  );
}
