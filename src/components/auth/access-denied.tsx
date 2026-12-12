import { ArrowLeft, ShieldAlert } from "lucide-react";
import Link from "next/link";

export default function AccessDenied() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-slate-50 px-4">
      <div className="flex max-w-md flex-col items-center rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:flex-row sm:text-left">
        <span className="grid size-14 shrink-0 place-items-center rounded-full bg-red-100">
          <ShieldAlert className="size-7 text-red-600" aria-hidden="true" />
        </span>
        <div className="mt-5 sm:mt-0 sm:ml-5">
          <h1 className="text-xl font-semibold text-slate-950">
            Access denied
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            You do not have permission to view this page.
          </p>
          <Link
            href="/"
            className="mt-4 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-[#1762a7] transition-colors hover:text-[#12558f] hover:underline"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}