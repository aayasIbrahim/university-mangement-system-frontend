"use client";

import { useEffect } from "react";
import { Container } from "@/components/site/container";
import { ErrorState } from "@/components/states/error-state";

export default function MarketingError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Public page error:", error);
  }, [error]);

  return (
    <Container className="py-16 sm:py-24">
      <ErrorState
        title="This page couldn’t be displayed"
        message="An unexpected error interrupted the page. Try again, or return to the homepage to continue exploring Crestmont University."
        onRetry={retry}
        secondaryAction={{ label: "Back to home", href: "/" }}
      />
    </Container>
  );
}
