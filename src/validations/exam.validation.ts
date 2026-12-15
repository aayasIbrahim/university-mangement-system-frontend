import { ExamStatus, ExamType } from "@/types";
import { z } from "zod";

const ExamFieldsSchema = z.object({
  title: z
    .string({ error: "Exam title is required" })
    .trim()
    .min(2, "Exam title must be at least 2 characters")
    .max(100, "Exam title cannot exceed 100 characters"),
  type: z.enum(ExamType, { error: "Exam type is invalid" }),
  status: z.enum(ExamStatus),
  totalMarks: z
    .number({ error: "Total marks must be a number" })
    .positive("Total marks must be greater than zero")
    .max(1000, "Total marks cannot exceed 1000"),
  weightage: z
    .number({ error: "Weightage must be a number" })
    .min(0, "Weightage cannot be negative")
    .max(100, "Weightage cannot exceed 100%"),
  examDate: z.union([z.string(), z.date()]),
  startTime: z
    .string({ error: "Start time is required" })
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Start time must be in HH:MM format"),
  endTime: z
    .string({ error: "End time is required" })
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "End time must be in HH:MM format"),
  roomNumber: z.string().trim().max(15, "Room number cannot exceed 15 characters").nullish(),
  sectionId: z
    .string({ error: "Section ID is required" })
    .uuid("Invalid Section ID format"),
  instructorId: z
    .string({ error: "Instructor ID is required" })
    .uuid("Invalid Instructor ID format"),
});

export const CreateExamZodSchema = ExamFieldsSchema;

export const UpdateExamZodSchema = ExamFieldsSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  { message: "At least one exam field is required for update." },
);

const ExamMarkSchema = z.object({
  studentId: z
    .string({ error: "Student ID is required" })
    .uuid("Student ID must be a valid UUID"),
  obtainedMarks: z
    .number({ error: "Obtained marks must be a number" })
    .min(0, "Obtained marks cannot be negative")
    .max(1000, "Obtained marks cannot exceed 1000"),
  isAbsent: z.boolean().optional(),
  remarks: z
    .string()
    .trim()
    .max(255, "Remarks cannot exceed 255 characters")
    .optional(),
});

export const SubmitExamMarksZodSchema = z.object({
  marks: z.array(ExamMarkSchema).min(1, "At least one exam mark is required"),
});

export type CreateExamPayload = z.input<typeof CreateExamZodSchema>;
export type UpdateExamPayload = z.input<typeof UpdateExamZodSchema>;
export type SubmitExamMarksPayload = z.input<typeof SubmitExamMarksZodSchema>;
