"use client";

import { DashboardRouteError } from "@/components/dashboard/dashboard-route-error";

export default function InstructorError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <DashboardRouteError
      error={error}
      retry={retry}
      overviewHref="/instructor"
    />
  );
}
