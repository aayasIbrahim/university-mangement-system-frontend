import { z } from "zod";

export const CreateDepartmentZodSchema = z.object({
  name: z
    .string({ error: "Department name is required" })
    .trim()
    .min(2, "Department name must be at least 2 characters long")
    .max(120, "Department name cannot exceed 120 characters"),
  code: z
    .string({ error: "Department code is required" })
    .min(2, "Department code must be at least 2 characters long")
    .max(20, "Department code cannot exceed 20 characters"),
  description: z
    .string({ error: "Description must be a text value" })
    .trim()
    .max(1000, "Description cannot exceed 1000 characters")
    .nullish(),
  adminId: z
    .string({ error: "Department admin ID must be a valid UUID" })
    .uuid("Department admin ID must be a valid UUID")
    .nullish(),
});

export const UpdateDepartmentZodSchema = z.object({
  name: z
    .string({ error: "Department name is required" })
    .trim()
    .min(2, "Department name must be at least 2 characters long")
    .max(120, "Department name cannot exceed 120 characters")
    .optional(),
  code: z
    .string({ error: "Department code is required" })
    .min(2, "Department code must be at least 2 characters long")
    .max(20, "Department code cannot exceed 20 characters")
    .optional(),
  description: z
    .string({ error: "Description must be a text value" })
    .trim()
    .max(1000, "Description cannot exceed 1000 characters")
    .nullish()
    .optional(),
  isActive: z.boolean().optional(),
});

export const AssignDepartmentAdminZodSchema = z.object({
  adminId: z
    .string({ error: "Department admin ID must be a valid UUID" })
    .uuid("Department admin ID must be a valid UUID")
    .nullable(),
});

export type CreateDepartmentPayload = z.infer<
  typeof CreateDepartmentZodSchema
>;
export type UpdateDepartmentPayload = z.infer<
  typeof UpdateDepartmentZodSchema
>;
export type AssignDepartmentAdminPayload = z.infer<
  typeof AssignDepartmentAdminZodSchema
>;
