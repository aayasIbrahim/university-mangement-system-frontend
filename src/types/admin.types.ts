import type { Role, User, UserStatus } from "./user.types";

export type AdminUser = Pick<
  User,
  | "id"
  | "email"
  | "firstName"
  | "middleName"
  | "lastName"
  | "phone"
  | "role"
  | "status"
  | "isActive"
  | "emailVerified"
  | "createdAt"
  | "updatedAt"
>;

export interface AdminDashboardStats {
  users: {
    total: number;
    byRole: Array<{ role: Role; _count: { _all: number } }>;
    byStatus: Array<{ status: UserStatus; _count: { _all: number } }>;
  };
  invoices: {
    _count: { _all: number };
    _sum: {
      totalAmount: number | null;
      paidAmount: number | null;
      dueAmount: number | null;
    };
  };
  verifiedPayments: {
    _count: { _all: number };
    _sum: { amountPaid: number | null };
  };
  recentUsers: AdminUser[];
}

export type AnalyticsPeriod = "7d" | "30d" | "90d" | "12m";

export interface AdminAnalyticsTimeSeries {
  date: string;
  users: number;
  applications: number;
  enrollments: number;
  revenue: number;
  payments: number;
}

export type AdminAnalyticsDistribution = Record<string, unknown>;

export interface AdminAnalytics {
  period: AnalyticsPeriod;
  range: {
    start: string;
    end: string;
  };
  timeSeries: AdminAnalyticsTimeSeries[];
  distributions: {
    invoiceStatus: AdminAnalyticsDistribution[];
    applicationStatus: AdminAnalyticsDistribution[];
    enrollmentStatus: AdminAnalyticsDistribution[];
  };
}

export interface AuditLog {
  id: string;
  action: string;
  entity: string;
  entityId: string | null;
  before: unknown;
  after: unknown;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: string;
  actor: Pick<AdminUser, "id" | "email" | "firstName" | "lastName" | "role">;
}
