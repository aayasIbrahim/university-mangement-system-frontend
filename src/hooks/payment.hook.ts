import {
  cancelInvoice,
  createCheckoutSession,
  createInvoice,
  getAllInvoices,
  getInvoiceStatus,
  getMyInvoices,
  processManualPayment,
  refundPayment,
} from "@/api";
import type {
  CreateInvoicePayload,
  ManualPaymentPayload,
  RefundPaymentPayload,
} from "@/validations";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export const invoicesQueryKey = ["invoices"] as const;
export const myInvoicesQueryKey = [...invoicesQueryKey, "my"] as const;
export const invoiceStatusQueryKey = (invoiceId: string) =>
  [...invoicesQueryKey, invoiceId, "status"] as const;

export function useGetAllInvoices() {
  return useQuery({
    queryKey: invoicesQueryKey,
    queryFn: getAllInvoices,
  });
}

export function useGetMyInvoices() {
  return useQuery({
    queryKey: myInvoicesQueryKey,
    queryFn: getMyInvoices,
  });
}

export function useGetInvoiceStatus(invoiceId: string) {
  return useQuery({
    queryKey: invoiceStatusQueryKey(invoiceId),
    queryFn: () => getInvoiceStatus(invoiceId),
    enabled: Boolean(invoiceId),
  });
}

export function useCreateInvoice() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateInvoicePayload) => createInvoice(payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: invoicesQueryKey }),
  });
}

export function useCreateCheckoutSession() {
  return useMutation({
    mutationFn: createCheckoutSession,
  });
}

export function useProcessManualPayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      invoiceId,
      payload,
    }: {
      invoiceId: string;
      payload: ManualPaymentPayload;
    }) => processManualPayment(invoiceId, payload),
    onSuccess: (_response, { invoiceId }) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: invoicesQueryKey }),
        queryClient.invalidateQueries({
          queryKey: invoiceStatusQueryKey(invoiceId),
        }),
      ]),
  });
}

export function useCancelInvoice() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelInvoice,
    onSuccess: (_response, invoiceId) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: invoicesQueryKey }),
        queryClient.invalidateQueries({
          queryKey: invoiceStatusQueryKey(invoiceId),
        }),
      ]),
  });
}

export function useRefundPayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      paymentId,
      payload,
    }: {
      paymentId: string;
      payload: RefundPaymentPayload;
    }) => refundPayment(paymentId, payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: invoicesQueryKey }),
  });
}
