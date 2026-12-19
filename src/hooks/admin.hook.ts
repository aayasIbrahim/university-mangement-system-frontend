import {
  getAdminAnalytics,
  getAdminAuditLogs,
  getAdminDashboardStats,
  getAdminUsers,
  updateAdminUserRole,
} from "@/api";
import type { AnalyticsPeriod } from "@/types";
import type {
  ListAuditLogsQuery,
  ListUsersQuery,
  UpdateUserRolePayload,
} from "@/validations";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export const adminUsersQueryKey = ["admin", "users"] as const;
export const adminDashboardStatsQueryKey = ["admin", "dashboard-stats"] as const;
export const adminAnalyticsQueryKey = ["admin", "analytics"] as const;
export const adminAuditLogsQueryKey = ["admin", "audit-logs"] as const;

export function useGetAdminUsers(query?: ListUsersQuery) {
  return useQuery({
    queryKey: [...adminUsersQueryKey, query ?? {}] as const,
    queryFn: () => getAdminUsers(query),
  });
}

export function useUpdateAdminUserRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      userId,
      payload,
    }: {
      userId: string;
      payload: UpdateUserRolePayload;
    }) => updateAdminUserRole(userId, payload),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: adminUsersQueryKey }),
        queryClient.invalidateQueries({
          queryKey: adminDashboardStatsQueryKey,
        }),
        queryClient.invalidateQueries({ queryKey: adminAuditLogsQueryKey }),
      ]),
  });
}

export function useGetAdminDashboardStats() {
  return useQuery({
    queryKey: adminDashboardStatsQueryKey,
    queryFn: getAdminDashboardStats,
  });
}

export function useGetAdminAnalytics(period: AnalyticsPeriod = "30d") {
  return useQuery({
    queryKey: [...adminAnalyticsQueryKey, period] as const,
    queryFn: () => getAdminAnalytics(period),
  });
}

export function useGetAdminAuditLogs(query?: ListAuditLogsQuery) {
  return useQuery({
    queryKey: [...adminAuditLogsQueryKey, query ?? {}] as const,
    queryFn: () => getAdminAuditLogs(query),
  });
}
