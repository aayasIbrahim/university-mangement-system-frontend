import { ArrowRight, CalendarDays, Clock, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";

const events = [
  {
    month: "Apr",
    day: "12",
    title: "Spring Open House",
    meta: "On campus · 9:00 a.m.",
  },
  {
    month: "May",
    day: "08",
    title: "Climate Innovation Symposium",
    meta: "Hybrid · 1:30 p.m.",
  },
  {
    month: "Jun",
    day: "20",
    title: "Alumni Reunion Weekend",
    meta: "Main quad · All day",
  },
];

export function NewsEvents() {
  return (
    <section id="news" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="News & events"
            title="What's happening at Crestmont."
            description="Research breakthroughs, campus traditions, and the conversations shaping our community."
          />
          <Link
            href="/news"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
          >
            View all news & events
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <article className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm">
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image
                src="/images/library.jpg"
                alt="A quiet aisle between tall bookshelves in the Crestmont University library"
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
              <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-primary backdrop-blur">
                Research
              </span>
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="size-3.5" aria-hidden="true" />
                  March 4, 2026
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-3.5" aria-hidden="true" />4 min read
                </span>
              </div>
              <h3 className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-[1.65rem] sm:leading-snug">
                Crestmont opens new Center for Climate Innovation
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                The $48 million facility brings together engineers, ecologists,
                and policy researchers to turn climate science into practical,
                community-led solutions.
              </p>
            </div>
          </article>

          <div className="flex flex-col rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-8">
            <h3 className="font-heading text-xl font-semibold tracking-tight">
              Upcoming events
            </h3>
            <ul className="mt-4 flex-1 divide-y divide-border/70">
              {events.map((event) => (
                <li key={event.title} className="flex items-center gap-4 py-4">
                  <div className="grid w-14 shrink-0 place-items-center rounded-xl border border-border/70 bg-muted/50 py-2">
                    <span className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-primary">
                      {event.month}
                    </span>
                    <span className="font-heading text-xl font-semibold leading-tight">
                      {event.day}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-semibold leading-snug text-foreground">
                      {event.title}
                    </h4>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <MapPin className="size-3 shrink-0" aria-hidden="true" />
                      {event.meta}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <a
              href="mailto:events@crestmont.edu"
              className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            >
              Request the full calendar
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
