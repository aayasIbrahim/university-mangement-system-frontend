import {
  ArrowRight,
  CalendarDays,
  Compass,
  FileText,
  Users,
} from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";

const steps = [
  {
    number: "01",
    icon: Compass,
    title: "Explore your options",
    description:
      "Compare programs, connect with faculty, and picture where a Crestmont degree can take you.",
    linkLabel: "Browse programs",
    href: "/academics",
  },
  {
    number: "02",
    icon: FileText,
    title: "Apply online",
    description:
      "Our application takes about 30 minutes. Submit transcripts, a short essay, and one recommendation.",
    linkLabel: "Start your application",
    href: "/apply",
  },
  {
    number: "03",
    icon: Users,
    title: "Visit and connect",
    description:
      "Book a campus tour, sit in on a class, or join a virtual session with current students.",
    linkLabel: "Book a visit",
    href: "/contact#visit",
  },
];

const deadlines = [
  { label: "Early action", date: "January 15, 2026" },
  { label: "Financial aid priority", date: "February 1, 2026" },
  { label: "Regular decision", date: "March 15, 2026" },
];

export function Admissions() {
  return (
    <section id="admissions" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Admissions"
            title="Your journey starts here."
            description="We review every application holistically—your story, your curiosity, and what you'll bring to the community matter as much as your grades."
          />
          <Link
            href="/apply"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
          >
            Apply now
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card p-6"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-4 font-heading text-7xl font-semibold text-primary/10"
              >
                {step.number}
              </span>
              <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <step.icon
                  className="size-5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>
              <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
              <Link
                href={step.href}
                className="group/link mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
              >
                {step.linkLabel}
                <ArrowRight
                  className="size-3.5 transition-transform group-hover/link:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-border/70 bg-muted/40 p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <CalendarDays className="size-4 text-primary" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-foreground">
              Key dates for Fall 2026
            </h3>
          </div>
          <dl className="mt-5 grid gap-5 sm:grid-cols-3">
            {deadlines.map((deadline) => (
              <div key={deadline.label}>
                <dt className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  {deadline.label}
                </dt>
                <dd className="mt-1.5 font-heading text-lg font-semibold text-foreground">
                  {deadline.date}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-xs text-muted-foreground">
            All deadlines are 11:59 p.m. Pacific Time. Applications are reviewed
            on a rolling basis.
          </p>
        </div>
      </Container>
    </section>
  );
}
