import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Payment return",
  description: "Return from Stripe Checkout and review your invoice status.",
};

export default function StudentPaymentSuccessPage() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-2xl items-center justify-center px-4 py-12">
      <section className="w-full rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-sm sm:p-12">
        <CheckCircle2
          aria-hidden="true"
          className="mx-auto size-14 text-emerald-600"
        />
        <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-950">
          You’re back from checkout
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-600">
          Stripe has returned you to the university portal. Your invoice will
          show as paid after the payment confirmation is received and processed.
          Check its latest status in My Invoices.
        </p>
        <Link
          href="/student/invoices"
          className="mt-7 inline-flex h-10 items-center justify-center rounded-xl bg-[#176b5b] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#12594c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176b5b] focus-visible:ring-offset-2"
        >
          View my invoices
        </Link>
      </section>
    </main>
  );
}
