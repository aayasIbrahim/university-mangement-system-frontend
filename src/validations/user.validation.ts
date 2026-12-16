import { z } from "zod";

export const UpdateProfileZodSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").optional(),
  middleName: z.string().optional(),
  lastName: z.string().trim().min(1, "Last name is required").optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
  emergencyPhone: z.string().optional(),
});

export type UpdateProfilePayload = z.input<typeof UpdateProfileZodSchema>;
