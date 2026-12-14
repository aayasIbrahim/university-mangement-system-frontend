import type { LucideIcon } from "lucide-react";

export function StudentSectionPage({
  title,
  description,
  icon: Icon,
}: {
  title: string;
  description: string;
  icon: LucideIcon;
}) {
  return (
    <section className="mx-auto max-w-5xl space-y-7">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#176b5b]">
          Student workspace
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          {title}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
          {description}
        </p>
      </div>

      <div className="grid min-h-72 place-items-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center shadow-sm shadow-slate-900/[0.02]">
        <div className="max-w-md">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#eaf4ef] text-[#176b5b]">
            <Icon className="size-6" aria-hidden="true" />
          </span>
          <h3 className="mt-5 text-base font-semibold text-slate-900">
            Nothing to show yet
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Your {title.toLowerCase()} information will appear here when it is
            available.
          </p>
        </div>
      </div>
    </section>
  );
}
