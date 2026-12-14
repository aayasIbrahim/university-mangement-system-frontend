import { z } from "zod";

export const MAX_FILE_SIZE = 5;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE * 1024 * 1024;
export const MAX_ADDITIONAL_FILES = 5;
export const MAX_BIO_LENGTH = 1000;

export const ACCEPTED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/png",
  "image/jpeg",
];

export function isAcceptedFileSize(fileSize: number) {
  return fileSize <= MAX_FILE_SIZE_BYTES;
}

export function isAcceptedFileType(fileType: string) {
  return ACCEPTED_FILE_TYPES.includes(fileType);
}

export const getCustomFileSchema = <T>(message: string) =>
  z.custom<T>(
    (value) =>
      value === null ||
      (value instanceof File &&
        isAcceptedFileSize(value.size) &&
        isAcceptedFileType(value.type)),
    { message },
  );
const emailSchema = z
  .string({ error: "Email is required" })
  .email("Invalid email format")
  .trim()
  .toLowerCase();

export const StudentApplicationZodSchema = z.object({
  user: z.object({
    firstName: z
      .string({ error: "First name is required" })
      .trim()
      .min(2, "First name must be at least 2 characters long"),
    middleName: z.string().trim().max(100).optional().or(z.literal("")),
    lastName: z
      .string({ error: "Last name is required" })
      .trim()
      .min(2, "Last name must be at least 2 characters long"),
    email: emailSchema,
    phone: z.string().trim().min(8).max(32).optional().or(z.literal("")),
  }),
  studentApplication: z.object({
    programId: z
      .string({ error: "Program ID is required" })
      .uuid("Invalid Program ID format"),
    batchId: z
      .string({ error: "Batch ID is required" })
      .uuid("Invalid Batch ID format"),
    address: z
      .string({ error: "Address is required" })
      .trim()
      .min(5, "Address must be at least 5 characters long")
      .max(2000),
    emergencyPhone: z
      .string()
      .trim()
      .min(8, "Emergency phone must be at least 8 characters long")
      .max(32)
      .optional()
      .or(z.literal("")),
  }),
});

const applicationFileSchema = getCustomFileSchema<File | null>(
  "Choose a PDF, DOC, DOCX, PNG, or JPEG file no larger than 5 MB.",
);

export const StudentApplicationFormZodSchema =
  StudentApplicationZodSchema.extend({
    resume: applicationFileSchema,
    additionalFiles: z
      .array(
        getCustomFileSchema<File>(
          "Each file must be a PDF, DOC, DOCX, PNG, or JPEG no larger than 5 MB.",
        ),
      )
      .max(
        MAX_ADDITIONAL_FILES,
        `You can upload up to ${MAX_ADDITIONAL_FILES} additional files.`,
      ),
  });

export const StudentApplicationEmailVerifyZodSchema = z.object({
  email: z.string().email("Invalid email"),
  otp: z.string().length(6, "OTP must be exactly 6 characters"),
});

export const StudentApplicationApproveZodSchema = z.object({
  applicationId: z.string().uuid("Invalid Application ID"),
});

export const StudentApplicationRejectZodSchema = z.object({
  applicationId: z.string().uuid("Invalid Application ID"),
  reason: z
    .string({ error: "Reason is required" })
    .trim()
    .min(3)
    .max(500),
});

export type ApplyStudentApplicationPayload = z.infer<
  typeof StudentApplicationZodSchema
>;
export type StudentApplicationFormValues = z.infer<
  typeof StudentApplicationFormZodSchema
>;
export type VerifyStudentApplicationEmailPayload = z.infer<
  typeof StudentApplicationEmailVerifyZodSchema
>;
export type ApproveStudentApplicationPayload = z.infer<
  typeof StudentApplicationApproveZodSchema
>;
export type RejectStudentApplicationPayload = z.infer<
  typeof StudentApplicationRejectZodSchema
>;
