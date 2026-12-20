"use client";

import { useGetMe } from "@/hooks";
import { dashboardPathByRole } from "@/routes";
import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import AuthLoading from "./auth-loading";

export default function GuestOnlyGuard({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const { data, isPending } = useGetMe();
  const user = data?.data;

  useEffect(() => {
    if (user) {
      router.replace(dashboardPathByRole[user.role]);
    }
  }, [router, user]);

  if (isPending || user) {
    return <AuthLoading label={user ? "Redirecting..." : undefined} />;
  }

  return <>{children}</>;
}
