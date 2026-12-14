import { z } from "zod";

const SectionFieldsSchema = z.object({
  sectionName: z
    .string({ error: "Section name is required" })
    .trim()
    .min(1, "Section name is required")
    .max(20, "Section name cannot exceed 20 characters"),
  capacity: z
    .number({ error: "Capacity must be a number" })
    .int("Capacity must be a whole number")
    .min(1, "Capacity must be at least 1")
    .max(1000, "Capacity cannot exceed 1000")
    .optional(),
  roomNumber: z
    .string()
    .trim()
    .max(20, "Room number cannot exceed 20 characters")
    .nullable()
    .optional()
    .transform((value) => (value === "" ? null : (value ?? null))),
  courseId: z
    .string({ error: "Course ID is required" })
    .uuid("Invalid Course ID format"),
  semesterId: z
    .string({ error: "Semester ID is required" })
    .uuid("Invalid Semester ID format"),
  isActive: z.boolean().optional(),
});

export const CreateSectionZodSchema = SectionFieldsSchema;

export const UpdateSectionZodSchema = SectionFieldsSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  { message: "At least one section field is required for update." },
);

export type CreateSectionPayload = z.input<typeof CreateSectionZodSchema>;
export type UpdateSectionPayload = z.input<typeof UpdateSectionZodSchema>;
