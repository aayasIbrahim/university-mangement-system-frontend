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
