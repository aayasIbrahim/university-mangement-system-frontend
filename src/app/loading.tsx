import { GraduationCap, LoaderCircle } from "lucide-react";

export default function RootLoading() {
  return (
    <main
      role="status"
      aria-live="polite"
      className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#f4f8f5] px-4"
    >
      <span className="grid size-12 place-items-center rounded-2xl bg-[#176b5b] text-white shadow-sm">
        <GraduationCap aria-hidden="true" className="size-6" />
      </span>
      <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-600">
        <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
        Loading Crestmont University…
      </span>
    </main>
  );
}
