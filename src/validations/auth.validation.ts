import { z } from "zod";

const passwordSchema = z
  .string({ error: "Password is required" })
  .min(8, "Password must be at least 8 characters long")
  .regex(/[a-z]/, "Password must contain at least 1 lowercase letter")
  .regex(/[A-Z]/, "Password must contain at least 1 uppercase letter")
  .regex(/[0-9]/, "Password must contain at least 1 number")
  .regex(/[^A-Za-z0-9]/, "Password must contain at least 1 special character");

const emailSchema = z
  .string({ error: "Email is required" })
  .trim()
  .email("Please enter a valid email address");

const studentProfileSchema = z
  .object({
    status: z
      .enum(["ACTIVE", "SUSPENDED", "GRADUATED", "WITHDRAWN"])
      .optional()
      .default("ACTIVE"),
    studentIdNo: z
      .string()
      .trim()
      .regex(
        /^STU-\d{4}-\d{3,}$/,
        "Invalid ID format. Must match STU-YYYY-XXX",
      )
      .optional(),
    batch: z.string().trim().min(2).max(50).optional(),
    program: z.string().trim().min(2).max(120).optional(),
    department: z.string().trim().min(2).max(120).optional(),
    semester: z.number().int().min(1).max(20).optional(),
    address: z.string().trim().max(500).optional(),
    emergencyPhone: z
      .string()
      .trim()
      .regex(/^\+?[0-9\s-]{8,32}$/, "Emergency phone number is invalid")
      .optional(),
  })
  .default({ status: "ACTIVE" });

export const StudentRegistrationZodSchema = z.object({
  firstName: z
    .string({ error: "First name is required" })
    .trim()
    .min(2, "First name must be at least 2 characters long")
    .max(100, "First name cannot exceed 100 characters"),
  middleName: z
    .string()
    .trim()
    .max(100, "Middle name cannot exceed 100 characters")
    .optional()
    .or(z.literal("")),
  lastName: z
    .string({ error: "Last name is required" })
    .trim()
    .min(2, "Last name must be at least 2 characters long")
    .max(100, "Last name cannot exceed 100 characters"),
  email: emailSchema,
  password: passwordSchema,
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s-]{8,20}$/, "Phone number is invalid")
    .optional()
    .or(z.literal("")),
  student: studentProfileSchema.optional(),
});

export const StudentEmailVerifyZodSchema = z.object({
  email: emailSchema,
  otp: z
    .string({ error: "OTP is required" })
    .trim()
    .regex(/^\d{6}$/, "OTP must be exactly 6 digits"),
});

export const LoginZodSchema = z.object({
  email: emailSchema,
  password: z
    .string({ error: "Password is required" })
    .min(1, "Password is required"),
});

export const ForgotPasswordZodSchema = z.object({
  email: emailSchema,
});

export const ResetPasswordZodSchema = z.object({
  email: emailSchema,
  newPassword: passwordSchema,
  otp: z
    .string({ error: "OTP is required" })
    .trim()
    .regex(/^\d{6}$/, "OTP must be exactly 6 digits"),
});

export const GoogleLoginZodSchema = z.object({
  idToken: z
    .string({ error: "Google ID token is required" })
    .trim()
    .min(1, "Google ID token is required"),
});
export const registrationSchema = StudentRegistrationZodSchema.extend({
  middleName: z
    .string()
    .trim()
    .max(100, "Middle name cannot exceed 100 characters")
    .or(z.literal("")),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s-]{8,20}$/, "Phone number is invalid")
    .or(z.literal("")),
  confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine((value) => value.password === value.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});
export const UserValidation = {
  StudentRegistrationZodSchema,
  StudentEmailVerifyZodSchema,
  LoginZodSchema,
  ForgotPasswordZodSchema,
  ResetPasswordZodSchema,
  GoogleLoginZodSchema,
};