import { z } from "zod";

const StudentIdSchema = z.string().uuid("Student ID must be a valid UUID");

export const GenerateTranscriptZodSchema = z.object({
  semesterId: z.string().uuid("Semester ID must be a valid UUID"),
});

export const TranscriptQueryZodSchema = z.object({
  studentId: StudentIdSchema.optional(),
  semesterId: z.string().uuid("Semester ID must be a valid UUID").optional(),
  status: z.string().optional(),
});

export type GenerateTranscriptPayload = z.input<
  typeof GenerateTranscriptZodSchema
>;
export type TranscriptQuery = z.input<typeof TranscriptQueryZodSchema>;
