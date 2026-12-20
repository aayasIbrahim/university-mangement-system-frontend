"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/states/error-state";

export function DashboardRouteError({
  error,
  retry,
  overviewHref,
}: {
  error: unknown;
  retry: () => void;
  overviewHref: string;
}) {
  useEffect(() => {
    console.error("Workspace page error:", error);
  }, [error]);

  return (
    <section className="mx-auto max-w-6xl py-4">
      <ErrorState
        title="This workspace page couldn’t load"
        message="An unexpected error interrupted the dashboard. Try again, or return to your workspace overview if the problem continues."
        onRetry={retry}
        secondaryAction={{ label: "Back to overview", href: overviewHref }}
      />
    </section>
  );
}
