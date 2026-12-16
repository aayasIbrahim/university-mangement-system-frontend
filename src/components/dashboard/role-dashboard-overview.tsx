import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export interface RoleDashboardLink {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

const tones = [
  "bg-emerald-50 text-emerald-700",
  "bg-blue-50 text-blue-700",
  "bg-violet-50 text-violet-700",
  "bg-amber-50 text-amber-700",
  "bg-rose-50 text-rose-700",
  "bg-cyan-50 text-cyan-700",
];

export function RoleDashboardOverview({
  title,
  description,
  links,
}: {
  title: string;
  description: string;
  links: RoleDashboardLink[];
}) {
  const primaryLink = links[0];

  return (
    <section className="mx-auto max-w-6xl space-y-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#104d43] via-[#176b5b] to-[#22816d] px-6 py-8 text-white shadow-lg shadow-[#164d42]/10 sm:px-9 sm:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-20 size-64 rounded-full border-[36px] border-white/[0.07] sm:right-12 sm:size-80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-24 size-48 rounded-full bg-white/[0.04]"
        />
        <div className="relative max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-100/80">
            {title} workspace
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Welcome back. Everything you need is right here.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-emerald-50/85 sm:text-base">
            {description}
          </p>
          {primaryLink && (
            <Link
              href={primaryLink.href}
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-[#14584b] transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#176b5b]"
            >
              Open {primaryLink.title.toLowerCase()}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>

      {links.length > 0 && (
        <div>
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
                Navigate your workspace
              </p>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
                Quick access
              </h2>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {links.map((item, index) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/[0.02] transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176b5b]/40"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`grid size-11 place-items-center rounded-xl ${tones[index % tones.length]}`}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <ArrowRight
                      className="mt-1 size-4 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-[#176b5b]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-slate-500">
                    {item.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
