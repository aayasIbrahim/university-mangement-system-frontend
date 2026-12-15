import { z } from "zod";
import { Role, UserStatus } from "@/types";

const PaginationQuerySchema = {
  page: z.coerce.number().int().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(100).optional(),
};

export const ListUsersZodSchema = z.object({
  ...PaginationQuerySchema,
  searchTerm: z.string().optional(),
  role: z.enum(Role).optional(),
  status: z.enum(UserStatus).optional(),
});

export const UpdateUserRoleZodSchema = z.object({
  role: z.enum(Role, { error: "User role is invalid" }),
});

export const ListAuditLogsZodSchema = z.object({
  ...PaginationQuerySchema,
  action: z.string().optional(),
  entity: z.string().optional(),
  entityId: z.string().optional(),
});

export type ListUsersQuery = z.output<typeof ListUsersZodSchema>;
export type UpdateUserRolePayload = z.input<typeof UpdateUserRoleZodSchema>;
export type ListAuditLogsQuery = z.output<typeof ListAuditLogsZodSchema>;
