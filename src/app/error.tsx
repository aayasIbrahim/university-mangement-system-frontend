"use client";

import { useEffect } from "react";
import { Logo } from "@/components/site/logo";
import { ErrorState } from "@/components/states/error-state";

export default function RootError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#f4f8f5] px-4 py-12">
      <div className="w-full max-w-xl space-y-6">
        <div className="flex justify-center">
          <Logo />
        </div>
        <div className="rounded-3xl border border-[#dce5df] bg-white p-3 shadow-xl shadow-[#153b2f]/[0.08] sm:p-4">
          <ErrorState
            title="Something went wrong"
            message="An unexpected error interrupted this page. You can try again, or return to the homepage to keep exploring Crestmont University."
            onRetry={retry}
            secondaryAction={{ label: "Back to home", href: "/" }}
            className="border-transparent bg-transparent"
          />
        </div>
      </div>
    </main>
  );
}
