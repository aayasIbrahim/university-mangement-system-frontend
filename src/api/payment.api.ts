import apiClient from "@/lib/apiClient";
import type { ApiResponse, Invoice, Payment, Refund } from "@/types";
import type {
  CreateInvoicePayload,
  ManualPaymentPayload,
  RefundPaymentPayload,
} from "@/validations";

export function createInvoice(payload: CreateInvoicePayload) {
  return apiClient<ApiResponse<Invoice>>("/payments/invoices", {
    method: "POST",
    body: payload,
  });
}

export function getAllInvoices() {
  return apiClient<ApiResponse<Invoice[]>>("/payments/invoices");
}

export function getMyInvoices() {
  return apiClient<ApiResponse<Invoice[]>>("/payments/invoices/me");
}

export function getInvoiceStatus(invoiceId: string) {
  return apiClient<ApiResponse<Invoice>>(
    `/payments/invoices/${invoiceId}/status`,
  );
}

export function createCheckoutSession(invoiceId: string) {
  return apiClient<ApiResponse<unknown>>(
    `/payments/invoices/${invoiceId}/checkout`,
    {
      method: "POST",
    },
  );
}

export function processManualPayment(
  invoiceId: string,
  payload: ManualPaymentPayload,
) {
  return apiClient<ApiResponse<Payment>>(
    `/payments/invoices/${invoiceId}/manual-pay`,
    {
      method: "POST",
      body: payload,
    },
  );
}

export function cancelInvoice(invoiceId: string) {
  return apiClient<ApiResponse<Invoice>>(
    `/payments/invoices/${invoiceId}/cancel`,
    {
      method: "POST",
    },
  );
}

export function refundPayment(
  paymentId: string,
  payload: RefundPaymentPayload,
) {
  return apiClient<ApiResponse<Refund>>(
    `/payments/payments/${paymentId}/refund`,
    {
      method: "POST",
      body: payload,
    },
  );
}
