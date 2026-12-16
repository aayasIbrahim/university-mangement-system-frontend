import { z } from "zod";
import { AcademicReportType } from "@/types";

export const GenerateAcademicReportZodSchema = z
  .object({
    semesterId: z.string().uuid("Semester ID must be a valid UUID"),
    type: z.enum(AcademicReportType, {
      error: "Academic report type is invalid",
    }),
    title: z
      .string({ error: "Report title is required" })
      .trim()
      .min(1, "Report title is required"),
    departmentId: z
      .string()
      .uuid("Department ID must be a valid UUID")
      .optional(),
    programId: z.string().uuid("Program ID must be a valid UUID").optional(),
  })
  .superRefine((payload, context) => {
    if (
      payload.type === AcademicReportType.DEPARTMENT_PERFORMANCE &&
      !payload.departmentId
    ) {
      context.addIssue({
        code: "custom",
        message: "Select a department for department performance reports.",
        path: ["departmentId"],
      });
    }

    if (
      payload.type === AcademicReportType.PROGRAM_PERFORMANCE &&
      !payload.programId
    ) {
      context.addIssue({
        code: "custom",
        message: "Select a program for program performance reports.",
        path: ["programId"],
      });
    }
  });

export type GenerateAcademicReportPayload = z.input<
  typeof GenerateAcademicReportZodSchema
>;
