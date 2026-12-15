import { AttendanceStatus } from "@/types";
import { z } from "zod";

const AttendanceRecordSchema = z.object({
  studentId: z
    .string({ error: "Student ID is required" })
    .uuid("Student ID must be a valid UUID"),
  status: z.enum(AttendanceStatus, {
    error: "Attendance status is invalid",
  }),
  remarks: z
    .string({ error: "Remarks must be a string" })
    .trim()
    .max(255, "Remarks cannot exceed 255 characters")
    .optional(),
});

export const MarkAttendanceZodSchema = z.object({
  attendances: z
    .array(AttendanceRecordSchema)
    .min(1, "At least one attendance record is required"),
});

export const UpdateAttendanceZodSchema = z
  .object({
    status: z
      .enum(AttendanceStatus, {
        error: "Attendance status is invalid",
      })
      .optional(),
    remarks: z
      .string({ error: "Remarks must be a string" })
      .trim()
      .max(255, "Remarks cannot exceed 255 characters")
      .nullish(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one attendance field is required for update.",
  });

export type MarkAttendancePayload = z.input<typeof MarkAttendanceZodSchema>;
export type UpdateAttendancePayload = z.input<
  typeof UpdateAttendanceZodSchema
>;
