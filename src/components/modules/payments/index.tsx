"use client";

import {
  ArrowUpRight,
  CreditCard,
  Eye,
  Plus,
  ReceiptText,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import type { Invoice, InvoiceItem, Payment, PaymentMethod } from "@/types";
import { PaymentMethod as PaymentMethods } from "@/types";
import {
  useCancelInvoice,
  useCreateCheckoutSession,
  useCreateInvoice,
  useGetAllInvoices,
  useGetInvoiceStatus,
  useGetMyInvoices,
  useProcessManualPayment,
  useRefundPayment,
} from "@/hooks";
import { getApiErrorMessage } from "@/lib/api-error";
import {
  CreateInvoiceZodSchema,
  ManualPaymentZodSchema,
  RefundPaymentZodSchema,
  type CreateInvoicePayload,
  type ManualPaymentPayload,
  type RefundPaymentPayload,
} from "@/validations";
import { ErrorState } from "@/components/states/error-state";
import { Button } from "@/components/ui/button";
import { DetailsSkeleton } from "@/components/ui/details-skeleton";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TableSkeleton } from "@/components/ui/table-skeleton";
import { SelectField } from "@/components/ui/select-field";

type PaymentsMode = "superadmin" | "financeAdmin" | "student";

interface PaymentsModuleProps {
  mode: PaymentsMode;
}

interface InvoiceItemDraft {
  feeType: string;
  description: string;
  amount: string;
}

const workspaceLabels: Record<PaymentsMode, string> = {
  superadmin: "Super admin workspace",
  financeAdmin: "Finance workspace",
  student: "Student workspace",
};

const descriptions: Record<PaymentsMode, string> = {
  superadmin: "Create invoices and manage university payments.",
  financeAdmin: "Create invoices, record payments, and process refunds.",
  student: "Review your invoices and pay outstanding balances.",
};

const invoiceStatusClasses: Record<string, string> = {
  PAID: "bg-emerald-50 text-emerald-700",
  PARTIALLY_PAID: "bg-amber-50 text-amber-700",
  PENDING: "bg-blue-50 text-blue-700",
  OVERDUE: "bg-red-50 text-red-700",
  CANCELLED: "bg-slate-100 text-slate-600",
  FAILED: "bg-red-50 text-red-700",
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const getString = (value: unknown) =>
  typeof value === "string" ? value : undefined;

function studentLabel(invoice: Invoice) {
  const name = [
    invoice.student?.user?.firstName,
    invoice.student?.user?.lastName,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    name ||
    invoice.student?.studentIdNo ||
    invoice.student?.user?.email ||
    invoice.studentId
  );
}

function formatAmount(value: number, currency: string) {
  const normalizedCurrency = /^[A-Za-z]{3}$/.test(currency)
    ? currency.toUpperCase()
    : "";
  if (normalizedCurrency) {
    try {
      return new Intl.NumberFormat(undefined, {
        style: "currency",
        currency: normalizedCurrency,
      }).format(Number(value));
    } catch {
      // Fall through when the stored currency is not supported by this runtime.
    }
  }
  return `${Number(value).toFixed(2)} ${currency}`;
}

function statusClass(status: string) {
  return invoiceStatusClasses[status] ?? "bg-slate-100 text-slate-700";
}

function invoiceIsPayable(invoice: Invoice) {
  return (
    invoice.dueAmount > 0 &&
    invoice.status !== "CANCELLED" &&
    invoice.status !== "PAID"
  );
}

export default function PaymentsModule({ mode }: PaymentsModuleProps) {
  const isStudent = mode === "student";
  const canManage = !isStudent;
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [viewingInvoiceId, setViewingInvoiceId] = useState("");
  const [manualInvoice, setManualInvoice] = useState<Invoice | null>(null);
  const [refundPayment, setRefundPayment] = useState<Payment | null>(null);

  const {
    data: allInvoicesResponse,
    isPending: areAllInvoicesPending,
    isError: areAllInvoicesError,
    error: allInvoicesError,
    refetch: refetchAllInvoices,
  } = useGetAllInvoices();
  const {
    data: myInvoicesResponse,
    isPending: areMyInvoicesPending,
    isError: areMyInvoicesError,
    error: myInvoicesError,
    refetch: refetchMyInvoices,
  } = useGetMyInvoices();
  const {
    data: invoiceStatusResponse,
    isPending: isInvoiceStatusPending,
    isError: isInvoiceStatusError,
    error: invoiceStatusError,
    refetch: refetchInvoiceStatus,
  } = useGetInvoiceStatus(viewingInvoiceId);

  const createInvoice = useCreateInvoice();
  const createCheckout = useCreateCheckoutSession();
  const cancelInvoice = useCancelInvoice();
  const processManualPayment = useProcessManualPayment();
  const refund = useRefundPayment();

  const invoices = isStudent
    ? (myInvoicesResponse?.data ?? [])
    : (allInvoicesResponse?.data ?? []);
  const isPending = isStudent ? areMyInvoicesPending : areAllInvoicesPending;
  const isError = isStudent ? areMyInvoicesError : areAllInvoicesError;
  const listError = isStudent ? myInvoicesError : allInvoicesError;
  const refetchInvoices = isStudent ? refetchMyInvoices : refetchAllInvoices;
  const invoiceDetails = invoiceStatusResponse?.data;

  const [studentId, setStudentId] = useState("");
  const [semesterId, setSemesterId] = useState("");
  const [currency, setCurrency] = useState("BDT");
  const [dueDate, setDueDate] = useState("");
  const [invoiceItems, setInvoiceItems] = useState<InvoiceItemDraft[]>([
    { feeType: "", description: "", amount: "" },
  ]);
  const [createError, setCreateError] = useState("");

  const [manualAmount, setManualAmount] = useState("");
  const [manualMethod, setManualMethod] = useState<PaymentMethod>(
    PaymentMethods.CASH,
  );
  const [manualTransactionId, setManualTransactionId] = useState("");
  const [manualRemarks, setManualRemarks] = useState("");
  const [manualError, setManualError] = useState("");

  const [refundAmount, setRefundAmount] = useState("");
  const [refundReason, setRefundReason] = useState("");
  const [refundError, setRefundError] = useState("");

  const handleCreateInvoice = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCreateError("");
    const payload: CreateInvoicePayload = {
      studentId,
      semesterId,
      currency,
      dueDate: dueDate ? `${dueDate}T00:00:00.000Z` : "",
      items: invoiceItems.map((item) => ({
        feeType: item.feeType,
        ...(item.description.trim()
          ? { description: item.description.trim() }
          : {}),
        amount: Number(item.amount),
      })),
    };
    const parsed = CreateInvoiceZodSchema.safeParse(payload);
    if (!parsed.success) {
      setCreateError(
        parsed.error.issues[0]?.message ?? "Enter valid invoice details.",
      );
      return;
    }
    if (!dueDate || Number.isNaN(new Date(`${dueDate}T00:00:00.000Z`).getTime())) {
      setCreateError("Select a valid invoice due date.");
      return;
    }

    try {
      await createInvoice.mutateAsync(parsed.data);
      toast.add({
        title: "Invoice created",
        description: "The invoice is now available to the student.",
        type: "success",
      });
      setIsCreateOpen(false);
      resetCreateForm();
    } catch (requestError) {
      setCreateError(
        getApiErrorMessage(requestError, "Unable to create the invoice."),
      );
    }
  };

  const resetCreateForm = () => {
    setStudentId("");
    setSemesterId("");
    setCurrency("BDT");
    setDueDate("");
    setInvoiceItems([{ feeType: "", description: "", amount: "" }]);
    setCreateError("");
  };

  const handleCheckout = async (invoice: Invoice) => {
    try {
      const response = await createCheckout.mutateAsync(invoice.id);
      const data = isRecord(response) && "data" in response
        ? response.data
        : response;
      const checkoutUrl =
        typeof data === "string"
          ? data
          : isRecord(data)
            ? getString(data.url) ??
              getString(data.checkoutUrl) ??
              getString(data.paymentUrl)
            : undefined;

      if (!checkoutUrl) {
        throw new Error(
          "Checkout session was created, but the server did not return a redirect URL.",
        );
      }

      const destination = new URL(checkoutUrl);
      if (destination.protocol !== "https:") {
        throw new Error("The checkout response contained an invalid URL.");
      }
      window.location.assign(destination.toString());
    } catch (requestError) {
      toast.add({
        title: "Unable to start checkout",
        description: getApiErrorMessage(
          requestError,
          "Please try again or contact the finance office.",
        ),
        type: "error",
      });
    }
  };

  const handleCancelInvoice = async (invoice: Invoice) => {
    if (!window.confirm(`Cancel invoice for ${studentLabel(invoice)}?`)) return;
    try {
      await cancelInvoice.mutateAsync(invoice.id);
      toast.add({
        title: "Invoice cancelled",
        description: "The invoice has been cancelled.",
        type: "success",
      });
    } catch (requestError) {
      toast.add({
        title: "Unable to cancel invoice",
        description: getApiErrorMessage(requestError, "Please try again."),
        type: "error",
      });
    }
  };

  const openManualPayment = (invoice: Invoice) => {
    setManualInvoice(invoice);
    setManualAmount(String(invoice.dueAmount));
    setManualMethod(PaymentMethods.CASH);
    setManualTransactionId("");
    setManualRemarks("");
    setManualError("");
  };

  const handleManualPayment = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    if (!manualInvoice) return;
    setManualError("");
    const parsed = ManualPaymentZodSchema.safeParse({
      amountPaid: Number(manualAmount),
      paymentMethod: manualMethod,
      transactionId: manualTransactionId,
      ...(manualRemarks.trim() ? { remarks: manualRemarks.trim() } : {}),
    });
    if (!parsed.success) {
      setManualError(
        parsed.error.issues[0]?.message ?? "Enter valid payment details.",
      );
      return;
    }
    try {
      await processManualPayment.mutateAsync({
        invoiceId: manualInvoice.id,
        payload: parsed.data as ManualPaymentPayload,
      });
      toast.add({
        title: "Payment recorded",
        description: "The manual payment was added to the invoice.",
        type: "success",
      });
      setManualInvoice(null);
    } catch (requestError) {
      setManualError(
        getApiErrorMessage(requestError, "Unable to record the payment."),
      );
    }
  };

  const handleRefund = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!refundPayment) return;
    setRefundError("");
    const parsed = RefundPaymentZodSchema.safeParse({
      amount: Number(refundAmount),
      ...(refundReason.trim() ? { reason: refundReason.trim() } : {}),
    });
    if (!parsed.success) {
      setRefundError(
        parsed.error.issues[0]?.message ?? "Enter a valid refund amount.",
      );
      return;
    }
    try {
      await refund.mutateAsync({
        paymentId: refundPayment.id,
        payload: parsed.data as RefundPaymentPayload,
      });
      toast.add({
        title: "Refund processed",
        description: "The refund request was processed successfully.",
        type: "success",
      });
      setRefundPayment(null);
    } catch (requestError) {
      setRefundError(
        getApiErrorMessage(requestError, "Unable to process the refund."),
      );
    }
  };

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#176b5b]">
            {workspaceLabels[mode]}
          </p>
          <h1 className="mt-2 flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            <CreditCard aria-hidden="true" className="size-7 text-[#176b5b]" />
            {isStudent ? "My invoices" : "Invoices"}
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            {descriptions[mode]}
          </p>
        </div>
        {canManage && (
          <Button
            type="button"
            onClick={() => {
              resetCreateForm();
              setIsCreateOpen(true);
            }}
            className="h-10 gap-2 rounded-xl bg-[#176b5b] px-4 text-white hover:bg-[#12594c]"
          >
            <Plus aria-hidden="true" className="size-4" />
            Create invoice
          </Button>
        )}
      </header>

      {isError ? (
        <ErrorState
          compact
          title="Unable to load invoices"
          message={getApiErrorMessage(listError, "Unable to load invoices.")}
          onRetry={() => void refetchInvoices()}
        />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <Table className="min-w-[1000px]">
            <TableHeader>
              <TableRow className="bg-slate-50 hover:bg-slate-50">
                {!isStudent && <TableHead className="px-4">Student</TableHead>}
                <TableHead className={isStudent ? "px-4" : ""}>Invoice</TableHead>
                <TableHead>Semester</TableHead>
                <TableHead>Due date</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Paid</TableHead>
                <TableHead>Due</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isPending ? (
                <TableSkeleton
                  columns={isStudent ? 8 : 9}
                  label="Loading invoices…"
                />
              ) : invoices.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={isStudent ? 8 : 9}
                    className="h-32 text-center text-slate-500"
                  >
                    No invoices found.
                  </TableCell>
                </TableRow>
              ) : (
                invoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    {!isStudent && (
                      <TableCell className="px-4">
                        <span className="block font-medium text-slate-900">
                          {studentLabel(invoice)}
                        </span>
                        {invoice.student?.studentIdNo && (
                          <span className="text-xs text-slate-500">
                            {invoice.student.studentIdNo}
                          </span>
                        )}
                      </TableCell>
                    )}
                    <TableCell className={isStudent ? "px-4" : ""}>
                      <span className="font-medium text-slate-900">
                        {invoice.id.slice(0, 8).toUpperCase()}
                      </span>
                      <span className="block text-xs text-slate-500">
                        {invoice.items.length} fee item
                        {invoice.items.length === 1 ? "" : "s"}
                      </span>
                    </TableCell>
                    <TableCell className="text-slate-600">
                      {invoice.semester?.name ?? invoice.semesterId}
                    </TableCell>
                    <TableCell className="text-slate-600">
                      {new Date(invoice.dueDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-slate-700">
                      {formatAmount(invoice.totalAmount, invoice.currency)}
                    </TableCell>
                    <TableCell className="text-slate-700">
                      {formatAmount(invoice.paidAmount, invoice.currency)}
                    </TableCell>
                    <TableCell className="font-medium text-slate-900">
                      {formatAmount(invoice.dueAmount, invoice.currency)}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusClass(invoice.status)}`}
                      >
                        {invoice.status.replaceAll("_", " ")}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-end gap-1">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setViewingInvoiceId(invoice.id)}
                          aria-label={`View invoice ${invoice.id.slice(0, 8)}`}
                        >
                          <Eye aria-hidden="true" />
                        </Button>
                        {canManage && invoiceIsPayable(invoice) && (
                          <>
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => openManualPayment(invoice)}
                              aria-label="Record manual payment"
                            >
                              <ReceiptText aria-hidden="true" />
                            </Button>
                            <Button
                              type="button"
                              variant="destructive"
                              disabled={cancelInvoice.isPending}
                              onClick={() => void handleCancelInvoice(invoice)}
                              aria-label="Cancel invoice"
                            >
                              <XCircle aria-hidden="true" />
                            </Button>
                          </>
                        )}
                        {isStudent && invoiceIsPayable(invoice) && (
                          <Button
                            type="button"
                            disabled={createCheckout.isPending}
                            onClick={() => void handleCheckout(invoice)}
                            aria-label="Pay invoice online"
                            className="bg-[#176b5b] text-white hover:bg-[#12594c]"
                          >
                            <ArrowUpRight aria-hidden="true" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      )}

      <p className="text-sm text-slate-500">{invoices.length} invoice(s)</p>

      <Dialog
        open={isCreateOpen}
        onOpenChange={(open) => {
          setIsCreateOpen(open);
          if (!open) resetCreateForm();
        }}
      >
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create invoice</DialogTitle>
            <DialogDescription>
              Enter the student profile UUID, semester, due date, and one or
              more fee items.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateInvoice} className="space-y-4">
            <label className="block space-y-1.5 text-sm font-medium text-slate-700">
              <span>Student profile ID</span>
              <Input
                value={studentId}
                onChange={(event) => setStudentId(event.target.value)}
                placeholder="UUID from the student profile"
                required
              />
            </label>
            <div className="grid gap-3 sm:grid-cols-3">
              <label className="block space-y-1.5 text-sm font-medium text-slate-700 sm:col-span-2">
                <span>Semester ID</span>
                <Input
                  value={semesterId}
                  onChange={(event) => setSemesterId(event.target.value)}
                  placeholder="UUID from semester"
                  required
                />
              </label>
              <label className="block space-y-1.5 text-sm font-medium text-slate-700">
                <span>Currency</span>
                <Input
                  value={currency}
                  onChange={(event) => setCurrency(event.target.value)}
                  placeholder="BDT"
                  maxLength={3}
                  required
                />
              </label>
            </div>
            <label className="block space-y-1.5 text-sm font-medium text-slate-700">
              <span>Due date</span>
              <Input
                type="date"
                value={dueDate}
                onChange={(event) => setDueDate(event.target.value)}
                required
              />
            </label>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900">
                  Fee items
                </h3>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    setInvoiceItems((current) => [
                      ...current,
                      { feeType: "", description: "", amount: "" },
                    ])
                  }
                >
                  Add item
                </Button>
              </div>
              {invoiceItems.map((item, index) => (
                <div
                  key={`invoice-item-${index}`}
                  className="grid gap-2 rounded-lg border border-slate-200 p-3 sm:grid-cols-2"
                >
                  <Input
                    value={item.feeType}
                    onChange={(event) =>
                      setInvoiceItems((current) =>
                        current.map((entry, itemIndex) =>
                          itemIndex === index
                            ? { ...entry, feeType: event.target.value }
                            : entry,
                        ),
                      )
                    }
                    placeholder="Fee type"
                    aria-label={`Fee type ${index + 1}`}
                    required
                  />
                  <Input
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={item.amount}
                    onChange={(event) =>
                      setInvoiceItems((current) =>
                        current.map((entry, itemIndex) =>
                          itemIndex === index
                            ? { ...entry, amount: event.target.value }
                            : entry,
                        ),
                      )
                    }
                    placeholder="Amount"
                    aria-label={`Fee amount ${index + 1}`}
                    required
                  />
                  <Input
                    value={item.description}
                    onChange={(event) =>
                      setInvoiceItems((current) =>
                        current.map((entry, itemIndex) =>
                          itemIndex === index
                            ? { ...entry, description: event.target.value }
                            : entry,
                        ),
                      )
                    }
                    placeholder="Description (optional)"
                    aria-label={`Fee description ${index + 1}`}
                  />
                  {invoiceItems.length > 1 && (
                    <Button
                      type="button"
                      variant="destructive"
                      onClick={() =>
                        setInvoiceItems((current) =>
                          current.filter((_, itemIndex) => itemIndex !== index),
                        )
                      }
                    >
                      Remove item
                    </Button>
                  )}
                </div>
              ))}
            </div>
            {createError && (
              <p role="alert" className="text-sm text-red-700">
                {createError}
              </p>
            )}
            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={createInvoice.isPending}
                className="bg-[#176b5b] text-white hover:bg-[#12594c]"
              >
                {createInvoice.isPending ? "Creating…" : "Create invoice"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(manualInvoice)}
        onOpenChange={(open) => {
          if (!open) setManualInvoice(null);
        }}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Record manual payment</DialogTitle>
            <DialogDescription>
              Record a cash, bank, or mobile payment against this invoice.
            </DialogDescription>
          </DialogHeader>
          {manualInvoice && (
            <form onSubmit={handleManualPayment} className="space-y-4">
              <p className="text-sm text-slate-600">
                Outstanding balance:{" "}
                <strong>
                  {formatAmount(
                    manualInvoice.dueAmount,
                    manualInvoice.currency,
                  )}
                </strong>
              </p>
              <label className="block space-y-1.5 text-sm font-medium text-slate-700">
                <span>Amount paid</span>
                <Input
                  type="number"
                  min="0.01"
                  max={manualInvoice.dueAmount}
                  step="0.01"
                  value={manualAmount}
                  onChange={(event) => setManualAmount(event.target.value)}
                  required
                />
              </label>
              <label
                htmlFor="manual-payment-method"
                className="block space-y-1.5 text-sm font-medium text-slate-700"
              >
                <span>Payment method</span>
                <SelectField
                  id="manual-payment-method"
                  value={manualMethod}
                  options={Object.values(PaymentMethods).map((method) => ({
                    value: method,
                    label: method.replaceAll("_", " "),
                  }))}
                  placeholder="Select a payment method"
                  onValueChange={(value) =>
                    setManualMethod(value as PaymentMethod)
                  }
                />
              </label>
              <label className="block space-y-1.5 text-sm font-medium text-slate-700">
                <span>Transaction / receipt ID</span>
                <Input
                  value={manualTransactionId}
                  onChange={(event) =>
                    setManualTransactionId(event.target.value)
                  }
                  required
                />
              </label>
              <label className="block space-y-1.5 text-sm font-medium text-slate-700">
                <span>Remarks (optional)</span>
                <Input
                  value={manualRemarks}
                  onChange={(event) => setManualRemarks(event.target.value)}
                />
              </label>
              {manualError && (
                <p role="alert" className="text-sm text-red-700">
                  {manualError}
                </p>
              )}
              <div className="flex justify-end">
                <Button
                  type="submit"
                  disabled={processManualPayment.isPending}
                  className="bg-[#176b5b] text-white hover:bg-[#12594c]"
                >
                  {processManualPayment.isPending
                    ? "Saving…"
                    : "Record payment"}
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(refundPayment)}
        onOpenChange={(open) => {
          if (!open) setRefundPayment(null);
        }}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Refund payment</DialogTitle>
            <DialogDescription>
              Enter the amount to refund and an optional reason.
            </DialogDescription>
          </DialogHeader>
          {refundPayment && (
            <form onSubmit={handleRefund} className="space-y-4">
              <p className="text-sm text-slate-600">
                Payment amount:{" "}
                <strong>{Number(refundPayment.amountPaid).toFixed(2)}</strong>
              </p>
              <label className="block space-y-1.5 text-sm font-medium text-slate-700">
                <span>Refund amount</span>
                <Input
                  type="number"
                  min="0.01"
                  max={refundPayment.amountPaid}
                  step="0.01"
                  value={refundAmount}
                  onChange={(event) => setRefundAmount(event.target.value)}
                  required
                />
              </label>
              <label className="block space-y-1.5 text-sm font-medium text-slate-700">
                <span>Reason (optional)</span>
                <Input
                  value={refundReason}
                  onChange={(event) => setRefundReason(event.target.value)}
                />
              </label>
              {refundError && (
                <p role="alert" className="text-sm text-red-700">
                  {refundError}
                </p>
              )}
              <div className="flex justify-end">
                <Button
                  type="submit"
                  disabled={refund.isPending}
                  variant="destructive"
                >
                  {refund.isPending ? "Processing…" : "Process refund"}
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(viewingInvoiceId)}
        onOpenChange={(open) => {
          if (!open) setViewingInvoiceId("");
        }}
      >
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {invoiceDetails
                ? `Invoice ${invoiceDetails.id.slice(0, 8).toUpperCase()}`
                : "Invoice details"}
            </DialogTitle>
            <DialogDescription>
              Fee breakdown and payment history.
            </DialogDescription>
          </DialogHeader>
          {isInvoiceStatusPending ? (
            <DetailsSkeleton label="Loading invoice details" rows={6} />
          ) : isInvoiceStatusError ? (
            <ErrorState
              compact
              title="Unable to load invoice details"
              message={getApiErrorMessage(
                invoiceStatusError,
                "Unable to load invoice details.",
              )}
              onRetry={() => void refetchInvoiceStatus()}
            />
          ) : invoiceDetails ? (
            <div className="space-y-5">
              <dl className="grid gap-3 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-2">
                <Detail label="Student">{studentLabel(invoiceDetails)}</Detail>
                <Detail label="Status">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusClass(invoiceDetails.status)}`}
                  >
                    {invoiceDetails.status.replaceAll("_", " ")}
                  </span>
                </Detail>
                <Detail label="Total">
                  {formatAmount(
                    invoiceDetails.totalAmount,
                    invoiceDetails.currency,
                  )}
                </Detail>
                <Detail label="Outstanding">
                  {formatAmount(
                    invoiceDetails.dueAmount,
                    invoiceDetails.currency,
                  )}
                </Detail>
                <Detail label="Due date">
                  {new Date(invoiceDetails.dueDate).toLocaleDateString()}
                </Detail>
              </dl>
              <section className="space-y-2">
                <h3 className="text-sm font-semibold text-slate-900">
                  Invoice items
                </h3>
                <div className="divide-y rounded-xl border border-slate-200">
                  {invoiceDetails.items.map((item: InvoiceItem, index) => (
                    <div
                      key={item.id ?? `${item.feeType}-${index}`}
                      className="flex justify-between gap-3 px-3 py-2 text-sm"
                    >
                      <span>
                        <strong className="block text-slate-800">
                          {item.feeType}
                        </strong>
                        {item.description && (
                          <span className="text-xs text-slate-500">
                            {item.description}
                          </span>
                        )}
                      </span>
                      <span className="font-medium text-slate-800">
                        {formatAmount(item.amount, invoiceDetails.currency)}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
              <section className="space-y-2">
                <h3 className="text-sm font-semibold text-slate-900">
                  Payments
                </h3>
                {(invoiceDetails.payments ?? []).length === 0 ? (
                  <p className="text-sm text-slate-500">
                    No payments have been recorded.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {(invoiceDetails.payments ?? []).map((payment) => (
                      <div
                        key={payment.id}
                        className="flex flex-col justify-between gap-2 rounded-lg border border-slate-200 p-3 text-sm sm:flex-row sm:items-center"
                      >
                        <div>
                          <p className="font-medium text-slate-800">
                            {formatAmount(
                              payment.amountPaid,
                              invoiceDetails.currency,
                            )}{" "}
                            · {payment.paymentMethod.replaceAll("_", " ")}
                          </p>
                          <p className="text-xs text-slate-500">
                            {payment.transactionId} · {payment.status}
                            {payment.paidAt
                              ? ` · ${new Date(payment.paidAt).toLocaleDateString()}`
                              : ""}
                          </p>
                          {(payment.refunds ?? []).map((paymentRefund) => (
                            <p
                              key={paymentRefund.id}
                              className="text-xs text-slate-500"
                            >
                              Refund {Number(paymentRefund.amount).toFixed(2)} ·{" "}
                              {paymentRefund.status}
                            </p>
                          ))}
                        </div>
                        {canManage &&
                          (payment.isVerified || payment.status === "PAID") && (
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => {
                                setRefundPayment(payment);
                                setRefundAmount(String(payment.amountPaid));
                                setRefundReason("");
                                setRefundError("");
                              }}
                            >
                              <RotateCcw aria-hidden="true" />
                              Refund
                            </Button>
                          )}
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function Detail({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <dt className="text-slate-500">{label}</dt>
      <dd className="mt-1 font-medium text-slate-900">{children}</dd>
    </div>
  );
}
