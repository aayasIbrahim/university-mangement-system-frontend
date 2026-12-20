"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface ErrorStateAction {
  label: string;
  href: string;
}

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
  secondaryAction?: ErrorStateAction;
  compact?: boolean;
  className?: string;
}

export function ErrorState({
  title = "Something went wrong",
  message = "We couldn’t load this content right now. Please try again.",
  onRetry,
  retryLabel = "Try again",
  secondaryAction,
  compact = false,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-red-200/80 bg-red-50/70 px-5 text-center",
        compact ? "py-6" : "min-h-64 py-10 sm:px-8",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="grid size-12 place-items-center rounded-2xl bg-red-100 text-red-700"
      >
        <AlertTriangle className="size-6" />
      </span>
      <h2 className="mt-4 text-base font-semibold text-slate-950 sm:text-lg">
        {title}
      </h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
        {message}
      </p>

      {onRetry || secondaryAction ? (
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          {onRetry ? (
            <Button
              type="button"
              onClick={onRetry}
              className="h-10 gap-2 rounded-xl bg-[#176b5b] px-4 text-sm font-semibold text-white hover:bg-[#12594c]"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              {retryLabel}
            </Button>
          ) : null}
          {secondaryAction ? (
            <Link
              href={secondaryAction.href}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              {secondaryAction.label}
            </Link>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
