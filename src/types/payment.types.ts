export const PaymentMethod = {
  BKASH: "BKASH",
  NAGAD: "NAGAD",
  ROCKET: "ROCKET",
  BANK_TRANSFER: "BANK_TRANSFER",
  CARD: "CARD",
  CASH: "CASH",
} as const;

export type PaymentMethod =
  (typeof PaymentMethod)[keyof typeof PaymentMethod];

export type FeeType = string;

export interface InvoiceItem {
  id?: string;
  feeType: FeeType;
  description?: string | null;
  amount: number;
}

export interface Invoice {
  id: string;
  studentId: string;
  semesterId: string;
  items: InvoiceItem[];
  currency: string;
  dueDate: string;
  totalAmount: number;
  paidAmount: number;
  dueAmount: number;
  status: string;
}

export interface Payment {
  id: string;
  invoiceId: string;
  amountPaid: number;
  paymentMethod: PaymentMethod;
  transactionId: string;
  status: string;
}

export interface Refund {
  id: string;
  paymentId: string;
  amount: number;
  status: string;
  reason?: string | null;
}
