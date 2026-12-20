"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";

type UrlStateValues = Record<string, string>;
type UrlStateUpdate<T extends UrlStateValues> = Partial<
  Record<keyof T, string | number | null | undefined>
>;

/**
 * Keeps list state (page, search, filters) in the URL query string so that
 * refreshing or bookmarking the page restores the same view.
 *
 * Pass a module-level defaults object so its reference stays stable.
 * Empty values and values equal to their default are removed from the URL.
 */
export function useUrlState<T extends UrlStateValues>(defaults: T) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const state = useMemo(() => {
    const next: UrlStateValues = { ...defaults };
    for (const key of Object.keys(defaults)) {
      const value = searchParams.get(key);
      if (value !== null) next[key] = value;
    }
    return next as T;
  }, [defaults, searchParams]);

  const setUrlState = useCallback(
    (updates: UrlStateUpdate<T>) => {
      const params = new URLSearchParams(searchParams.toString());
      let changed = false;

      for (const key of Object.keys(updates)) {
        const rawValue = updates[key as keyof T];
        const value =
          rawValue === null || rawValue === undefined ? "" : String(rawValue);

        if (!value || value === defaults[key]) {
          if (params.has(key)) {
            params.delete(key);
            changed = true;
          }
        } else if (params.get(key) !== value) {
          params.set(key, value);
          changed = true;
        }
      }

      if (!changed) return;

      const queryString = params.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
        scroll: false,
      });
    },
    [defaults, pathname, router, searchParams],
  );

  return [state, setUrlState] as const;
}

export function parsePageParam(value: string | undefined): number {
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}
