import apiClient from "@/lib/apiClient";
import type {
  AdminAnalytics,
  AdminDashboardStats,
  AdminUser,
  ApiResponse,
  AnalyticsPeriod,
  AuditLog,
} from "@/types";
import type {
  ListAuditLogsQuery,
  ListUsersQuery,
  UpdateUserRolePayload,
} from "@/validations";

export function getAdminUsers(query?: ListUsersQuery) {
  return apiClient<ApiResponse<AdminUser[]>>("/admin/users", { query });
}

export function updateAdminUserRole(
  userId: string,
  payload: UpdateUserRolePayload,
) {
  return apiClient<ApiResponse<AdminUser>>(`/admin/users/${userId}/role`, {
    method: "PATCH",
    body: payload,
  });
}

export function getAdminDashboardStats() {
  return apiClient<ApiResponse<AdminDashboardStats>>(
    "/admin/dashboard-stats",
  );
}

export function getAdminAnalytics(period: AnalyticsPeriod = "30d") {
  return apiClient<ApiResponse<AdminAnalytics>>("/admin/analytics", {
    query: { period },
  });
}

export function getAdminAuditLogs(query?: ListAuditLogsQuery) {
  return apiClient<ApiResponse<AuditLog[]>>("/admin/audit-logs", { query });
}
