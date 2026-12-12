"use client";

import type { ReactNode } from "react";
import QueryProvider from "./query.provider";
import GoogleAuthProvider from "./google-auth.provider";
import AdminAuthProvider from "./admin-auth.provider";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <GoogleAuthProvider>
      <QueryProvider>
        <AdminAuthProvider>
          <TooltipProvider>{children}</TooltipProvider>
        </AdminAuthProvider>
      </QueryProvider>
    </GoogleAuthProvider>
  );
}
