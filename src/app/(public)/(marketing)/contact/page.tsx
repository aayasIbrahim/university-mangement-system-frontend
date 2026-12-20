import {
  ArrowRight,
  CalendarDays,
  Clock,
  Compass,
  Mail,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/site/container";
import { PageCta } from "@/components/site/page-cta";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Crestmont University. Find contact details for admissions, campus visits, financial aid, the registrar, events, and IT support, plus directions and office hours.",
};

const departments = [
  {
    name: "Admissions",
    description:
      "Questions about applying, requirements, deadlines, or your application status.",
    email: "admissions@crestmont.edu",
    phone: "+1 (555) 012-3456",
  },
  {
    name: "Campus visits",
    description:
      "Book a campus tour, register for an information session, or plan a group visit.",
    email: "visits@crestmont.edu",
    phone: "+1 (555) 012-3470",
  },
  {
    name: "Financial aid",
    description:
      "FAFSA support, scholarships, billing, and payment plan questions.",
    email: "finaid@crestmont.edu",
    phone: "+1 (555) 012-3482",
  },
  {
    name: "Registrar",
    description:
      "Transcripts, enrollment verification, academic records, and graduation.",
    email: "registrar@crestmont.edu",
    phone: "+1 (555) 012-3491",
  },
  {
    name: "Events & media",
    description:
      "Event listings, press inquiries, and media requests for campus stories.",
    email: "events@crestmont.edu",
    phone: "+1 (555) 012-3505",
  },
  {
    name: "IT support",
    description:
      "Help with your student or staff portal account, email, and campus wifi.",
    email: "ithelp@crestmont.edu",
    phone: "+1 (555) 012-3518",
  },
];

const visitDetails = [
  {
    icon: MapPin,
    title: "Campus address",
    lines: ["1200 Cedar Avenue", "Crestmont, CA 90210"],
  },
  {
    icon: Clock,
    title: "Office hours",
    lines: ["Monday–Friday", "8:30 a.m.–5:00 p.m."],
  },
  {
    icon: CalendarDays,
    title: "Campus tours",
    lines: ["Weekdays at 10 a.m. & 2 p.m.", "Select Saturdays at 11 a.m."],
  },
  {
    icon: Compass,
    title: "Getting here",
    lines: [
      "Visitor parking at Gate 2 off Cedar Ave.",
      "Free campus shuttle from Crestmont Station.",
    ],
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        breadcrumb="Contact"
        title="We'd love to hear from you."
        description="Whether you're exploring programs, planning a visit, or need help with your portal account, our team is here to help. Reach the right department directly—or come say hello on campus."
      >
        <a
          href="mailto:admissions@crestmont.edu"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/20 transition-colors hover:bg-primary/80"
        >
          <Mail className="size-4" aria-hidden="true" />
          Email admissions
        </a>
        <a
          href="tel:+15550123456"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-border px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
        >
          <Phone className="size-4" aria-hidden="true" />
          +1 (555) 012-3456
        </a>
      </PageHero>

      <section className="py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Department directory"
            title="Talk to the right team."
            description="Each office responds within one business day. For quickest answers, email the department directly."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map((department) => (
              <article
                key={department.name}
                className="flex flex-col rounded-2xl border border-border/70 bg-card p-6 shadow-sm"
              >
                <h2 className="font-heading text-xl font-semibold tracking-tight">
                  {department.name}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {department.description}
                </p>
                <div className="mt-5 space-y-2 border-t border-border/70 pt-4 text-sm">
                  <a
                    href={`mailto:${department.email}`}
                    className="flex items-center gap-2.5 font-medium text-primary transition-colors hover:text-primary/80"
                  >
                    <Mail className="size-4 shrink-0" aria-hidden="true" />
                    <span className="break-all">{department.email}</span>
                  </a>
                  <a
                    href={`tel:${department.phone.replace(/[^+\d]/g, "")}`}
                    className="flex items-center gap-2.5 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Phone className="size-4 shrink-0" aria-hidden="true" />
                    {department.phone}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section
        id="visit"
        className="scroll-mt-24 border-y border-border/60 bg-muted/25 py-20 lg:py-28"
      >
        <Container className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Visit campus"
              title="Come see Crestmont in person."
              description="Walk the quad, sit in on a class, and meet current students. Tours last about 75 minutes and include a residence hall and library visit."
            />

            <dl className="mt-9 grid gap-5 sm:grid-cols-2">
              {visitDetails.map((detail) => (
                <div
                  key={detail.title}
                  className="flex gap-3.5 rounded-2xl border border-border/70 bg-card p-5"
                >
                  <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <detail.icon className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-sm font-semibold text-foreground">
                      {detail.title}
                    </dt>
                    {detail.lines.map((line) => (
                      <dd
                        key={line}
                        className="mt-1 text-sm leading-relaxed text-muted-foreground"
                      >
                        {line}
                      </dd>
                    ))}
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:visits@crestmont.edu"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/80"
              >
                <Mail className="size-4" aria-hidden="true" />
                Book a campus tour
              </a>
              <Link
                href="/admissions"
                className="group inline-flex h-11 items-center gap-2 rounded-lg border border-border px-5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
              >
                Admissions information
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border/60 shadow-xl">
            <Image
              src="/images/campus-life.jpg"
              alt="Students talking together on the Crestmont University campus"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 text-white backdrop-blur-md sm:inset-x-5 sm:bottom-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-primary">
                <Users className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[0.65rem] uppercase tracking-[0.2em] text-white/70">
                  Guided tours
                </p>
                <p className="mt-0.5 font-heading text-base font-semibold">
                  See campus through a student&apos;s eyes
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-28">
        <Container>
          <div className="grid gap-8 rounded-3xl border border-border/70 bg-card p-8 shadow-sm sm:p-10 lg:grid-cols-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Mailing address
              </p>
              <p className="mt-3 font-heading text-xl font-semibold leading-snug">
                Crestmont University
                <br />
                1200 Cedar Avenue
                <br />
                Crestmont, CA 90210
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Main switchboard
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Call{" "}
                <a
                  href="tel:+15550123456"
                  className="font-semibold text-foreground transition-colors hover:text-primary"
                >
                  +1 (555) 012-3456
                </a>{" "}
                Monday through Friday, 8:30 a.m. to 5:00 p.m. Pacific Time.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Emergency & after hours
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Campus safety is available 24/7 at{" "}
                <a
                  href="tel:+15550129111"
                  className="font-semibold text-foreground transition-colors hover:text-primary"
                >
                  +1 (555) 012-9111
                </a>
                . For emergencies, always call 911 first.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <PageCta
        eyebrow="Ready when you are"
        title="Your future starts with a conversation."
        description="Have a question we haven't answered? Reach out to our admissions team or start your application today."
        primaryAction={{ label: "Start your application", href: "/apply" }}
        secondaryAction={{ label: "Admissions & aid", href: "/admissions" }}
      />
    </>
  );
}
