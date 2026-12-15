import { z } from "zod";
import { PaymentMethod } from "@/types";

const InvoiceItemSchema = z.object({
  feeType: z.string().trim().min(1, "Fee type is required"),
  description: z.string().optional(),
  amount: z
    .number({ error: "Amount must be a number" })
    .positive("Amount must be greater than zero"),
});

export const CreateInvoiceZodSchema = z.object({
  studentId: z.string().uuid("Student ID must be a valid UUID"),
  semesterId: z.string().uuid("Semester ID must be a valid UUID"),
  items: z.array(InvoiceItemSchema).min(1, "At least one invoice item is required"),
  currency: z.string().trim().min(1, "Currency is required"),
  dueDate: z.union([z.string(), z.date()]),
});

export const ManualPaymentZodSchema = z.object({
  amountPaid: z
    .number({ error: "Amount paid must be a number" })
    .positive("Amount paid must be greater than zero"),
  paymentMethod: z.enum(PaymentMethod, {
    error: "Payment method is invalid",
  }),
  transactionId: z.string().trim().min(1, "Transaction ID is required"),
  remarks: z.string().optional(),
});

export const RefundPaymentZodSchema = z.object({
  amount: z
    .number({ error: "Refund amount must be a number" })
    .positive("Refund amount must be greater than zero"),
  reason: z.string().optional(),
});

export type CreateInvoicePayload = z.input<typeof CreateInvoiceZodSchema>;
export type ManualPaymentPayload = z.input<typeof ManualPaymentZodSchema>;
export type RefundPaymentPayload = z.input<typeof RefundPaymentZodSchema>;
