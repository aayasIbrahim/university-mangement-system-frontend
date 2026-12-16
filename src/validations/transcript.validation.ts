import { z } from "zod";
import { TranscriptStatus } from "@/types";

const StudentIdSchema = z.string().uuid("Student ID must be a valid UUID");

const PaginationQuerySchema = {
  page: z.coerce.number().int().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(100).optional(),
};

export const GenerateTranscriptZodSchema = z.object({
  semesterId: z.string().uuid("Semester ID must be a valid UUID"),
});

export const TranscriptQueryZodSchema = z.object({
  ...PaginationQuerySchema,
  studentId: StudentIdSchema.optional(),
  semesterId: z.string().uuid("Semester ID must be a valid UUID").optional(),
  status: z.enum(TranscriptStatus).optional(),
  searchTerm: z.string().optional(),
  sortBy: z.enum(["createdAt", "updatedAt", "sgpa", "cgpa", "status"]).optional(),
  sortOrder: z.enum(["asc", "desc"]).optional(),
});

export type GenerateTranscriptPayload = z.input<
  typeof GenerateTranscriptZodSchema
>;
export type TranscriptQuery = z.input<typeof TranscriptQueryZodSchema>;
