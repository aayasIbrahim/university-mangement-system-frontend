import { CourseType } from "@/types";
import { z } from "zod";

export const CreateCourseZodSchema = z.object({
  code: z
    .string({ error: "Course code is required" })
    .trim()
    .min(3, "Course code must be at least 3 characters long")
    .max(20, "Course code cannot exceed 20 characters"),
  title: z
    .string({ error: "Course title is required" })
    .trim()
    .min(3, "Course title must be at least 3 characters long")
    .max(150, "Course title cannot exceed 150 characters"),
  credits: z
    .number({ error: "Credits value is required" })
    .positive("Credits must be a positive number value")
    .max(6, "A single course credit cannot exceed 6 credits"),
  type: z.nativeEnum(CourseType).default(CourseType.CORE),
  departmentId: z
    .string({ error: "Department ID is required" })
    .uuid("Invalid Department ID format"),
  semesterId: z
    .string({ error: "Semester ID is required" })
    .uuid("Invalid Semester ID format"),
  programId: z
    .string({ error: "Program ID is required" })
    .uuid("Invalid Program ID format"),
  prerequisites: z
    .array(z.string().uuid("Each prerequisite item must be a valid UUID string"))
    .refine((items) => new Set(items).size === items.length, {
      message: "Prerequisite course IDs must be unique",
    })
    .optional(),
});

export const UpdateCourseZodSchema = CreateCourseZodSchema.partial().omit({
  departmentId: true,
  programId: true,
});

export type CreateCoursePayload = z.input<typeof CreateCourseZodSchema>;
export type UpdateCoursePayload = z.input<typeof UpdateCourseZodSchema>;
