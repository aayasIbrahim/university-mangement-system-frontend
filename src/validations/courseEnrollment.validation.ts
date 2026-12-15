import { z } from "zod";

export const EnrollInCourseZodSchema = z.object({
  sectionId: z
    .string({ error: "Section UUID identifier is required." })
    .uuid("Invalid field structure. Must be a valid UUID v4 format."),
  studentId: z
    .string()
    .uuid("Invalid field structure. Must be a valid UUID v4 format.")
    .optional(),
});

export const UpdateEnrollmentMarksZodSchema = z
  .object({
    classTestsMark: z
      .number({ error: "Class Test score metric must be a numeric value" })
      .min(0, "Scores cannot scale below absolute zero (0.00)")
      .max(
        100,
        "Individual composite weights cannot exceed institutional ceilings (100.00)",
      )
      .optional(),
    midTermMark: z
      .number({ error: "Midterm assessment metric must be a numeric value" })
      .min(0, "Scores cannot scale below absolute zero (0.00)")
      .max(
        100,
        "Individual composite weights cannot exceed institutional ceilings (100.00)",
      )
      .optional(),
    finalExamMark: z
      .number({ error: "Final evaluation mark metric must be a numeric value" })
      .min(0, "Scores cannot scale below absolute zero (0.00)")
      .max(
        100,
        "Individual composite weights cannot exceed institutional ceilings (100.00)",
      )
      .optional(),
    attendanceMark: z
      .number({ error: "Attendance calculation factor must be a numeric value" })
      .min(0, "Scores cannot scale below absolute zero (0.00)")
      .max(
        100,
        "Individual composite weights cannot exceed institutional ceilings (100.00)",
      )
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message:
      "At least one operational marking component parameter must be passed during update sequence context.",
  });

export type EnrollInCoursePayload = z.input<typeof EnrollInCourseZodSchema>;
export type UpdateEnrollmentMarksPayload = z.input<
  typeof UpdateEnrollmentMarksZodSchema
>;
