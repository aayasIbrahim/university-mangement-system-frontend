"use client";

import { DashboardRouteError } from "@/components/dashboard/dashboard-route-error";

export default function FinanceError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <DashboardRouteError error={error} retry={retry} overviewHref="/finance" />
  );
}
