import {
  ArrowRight,
  CalendarDays,
  Check,
  Compass,
  DollarSign,
  FileText,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/site/container";
import { PageCta } from "@/components/site/page-cta";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Everything you need to apply to Crestmont University: application steps, deadlines, requirements, tuition and financial aid, and international student guidance.",
};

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
    linkLabel: "Plan a visit",
    href: "/contact#visit",
  },
];

const deadlines = [
  { label: "Early action", date: "January 15, 2026" },
  { label: "Financial aid priority", date: "February 1, 2026" },
  { label: "Regular decision", date: "March 15, 2026" },
];

const requirements = [
  {
    title: "Completed application",
    description:
      "Apply through the Crestmont application or the Common Application. There is no application fee.",
  },
  {
    title: "High school or college transcripts",
    description:
      "Official transcripts from every secondary school and college you have attended.",
  },
  {
    title: "Personal essay",
    description:
      "A short essay (500–650 words) that tells us what you care about and how you think.",
  },
  {
    title: "One recommendation",
    description:
      "From a teacher, counselor, or mentor who knows your work and your character.",
  },
  {
    title: "English proficiency",
    description:
      "For applicants whose first language is not English: TOEFL, IELTS, or Duolingo scores.",
  },
  {
    title: "Test-optional policy",
    description:
      "SAT and ACT scores are optional for all applicants and never required for scholarships.",
  },
];

const costs = [
  {
    label: "Undergraduate tuition",
    value: "$12,800",
    note: "per year · California residents",
  },
  {
    label: "Non-resident tuition",
    value: "$28,600",
    note: "per year · out-of-state & international",
  },
  {
    label: "Housing & dining",
    value: "$11,200",
    note: "per year · on-campus average",
  },
  {
    label: "Average aid award",
    value: "$9,600",
    note: "78% of students receive aid",
  },
];

const supportDates = [
  {
    title: "Campus tours",
    detail: "Weekdays at 10:00 a.m. and 2:00 p.m., plus select Saturdays.",
  },
  {
    title: "Virtual information sessions",
    detail: "Every Tuesday at 7:00 p.m. Pacific Time.",
  },
  {
    title: "Admissions counseling",
    detail:
      "One-on-one appointments by phone or video, Monday through Friday.",
  },
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Admissions"
        breadcrumb="Admissions"
        title="Your journey starts here."
        description="We review every application holistically—your story, your curiosity, and what you'll bring to the community matter as much as your grades. Fall 2026 applications are open now."
      >
        <Link
          href="/apply"
          className={cn(
            buttonVariants(),
            "h-12 gap-2 rounded-lg px-6 text-sm font-semibold shadow-sm shadow-primary/20",
          )}
        >
          Start your application
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <Link
          href="/contact"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-12 gap-2 rounded-lg border-border px-6 text-sm font-semibold hover:bg-muted",
          )}
        >
          <Mail className="size-4" aria-hidden="true" />
          Contact admissions
        </Link>
      </PageHero>

      <section className="py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="How to apply"
            title="Three steps to Crestmont."
            description="No application fee, no minimum GPA cutoff, and a review process that looks at the whole person."
          />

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
                <h2 className="mt-5 font-heading text-xl font-semibold tracking-tight">
                  {step.title}
                </h2>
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
              <CalendarDays
                className="size-4 text-primary"
                aria-hidden="true"
              />
              <h2 className="text-sm font-semibold text-foreground">
                Key dates for Fall 2026
              </h2>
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
              All deadlines are 11:59 p.m. Pacific Time. Applications are
              reviewed on a rolling basis.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-y border-border/60 bg-muted/25 py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Application requirements"
            title="What you'll need to apply."
            description="Requirements vary slightly by program, but most first-year and transfer applicants submit the following."
          />

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {requirements.map((requirement) => (
              <li
                key={requirement.title}
                className="flex gap-3.5 rounded-2xl border border-border/70 bg-card p-6 shadow-sm"
              >
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                  <Check
                    className="size-4"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {requirement.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {requirement.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="tuition-aid" className="scroll-mt-24 py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Tuition & financial aid"
              title="A world-class education, within reach."
              description="Crestmont is consistently ranked a best value university. We meet a significant share of demonstrated need and award merit scholarships up to full tuition."
            />
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-border/70 bg-muted/40 p-5">
              <DollarSign
                className="mt-0.5 size-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">
                  No application fee.
                </span>{" "}
                Submit the FAFSA by February 1 to be considered for the fullest
                need-based aid package. Merit scholarships are awarded
                automatically with your application.
              </p>
            </div>
          </div>

          <dl className="grid gap-px overflow-hidden rounded-2xl border border-border/70 bg-border/70 sm:grid-cols-2">
            {costs.map((cost) => (
              <div key={cost.label} className="bg-card p-6 sm:p-7">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {cost.label}
                </dt>
                <dd className="mt-2 font-heading text-3xl font-semibold tracking-tight text-foreground">
                  {cost.value}
                </dd>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  {cost.note}
                </p>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section
        id="international"
        className="scroll-mt-24 border-t border-border/60 bg-muted/25 py-20 lg:py-28"
      >
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border/60 shadow-xl">
            <Image
              src="/images/graduation.jpg"
              alt="Crestmont graduates celebrating at commencement"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>

          <div>
            <SectionHeading
              eyebrow="International students"
              title="A global community, a warm welcome."
              description="Students from 62 countries call Crestmont home. Our international admissions team supports you from your first question through visa arrival and orientation."
            />
            <ul className="mt-8 space-y-4">
              {[
                {
                  icon: Globe,
                  text: "Visa and I-20 sponsorship for full-time degree students.",
                },
                {
                  icon: GraduationCap,
                  text: "English pathway and academic writing support in your first year.",
                },
                {
                  icon: Users,
                  text: "Global Buddy program pairing new students with current students.",
                },
              ].map((item) => (
                <li key={item.text} className="flex gap-3.5">
                  <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <item.icon className="size-4" aria-hidden="true" />
                  </span>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            >
              Contact international admissions
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-28">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Visit & connect"
            title="See Crestmont for yourself."
            description="The best way to understand Crestmont is to experience it. Join a tour, attend a virtual session, or meet with an admissions counselor."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {supportDates.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border/70 bg-card p-6 text-center shadow-sm"
              >
                <span className="mx-auto grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact#visit"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-11 gap-2 rounded-lg border-border px-5 text-sm font-semibold hover:bg-muted",
              )}
            >
              Plan your visit
            </Link>
            <a
              href="mailto:admissions@crestmont.edu"
              className="inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            >
              <Mail className="size-4" aria-hidden="true" />
              admissions@crestmont.edu
            </a>
          </div>
        </Container>
      </section>

      <PageCta
        eyebrow="Admissions 2026"
        title="Your future starts here."
        description="Join a community that will challenge your thinking and back your ambition. Applications for Fall 2026 are open now."
        primaryAction={{ label: "Start your application", href: "/apply" }}
        secondaryAction={{
          label: "Ask a question",
          href: "mailto:admissions@crestmont.edu",
          icon: Mail,
        }}
      />
    </>
  );
}
