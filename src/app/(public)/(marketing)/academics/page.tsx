import {
  ArrowRight,
  Briefcase,
  CalendarDays,
  Cpu,
  FlaskConical,
  Globe,
  GraduationCap,
  Handshake,
  Palette,
  Scale,
  Stethoscope,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/site/container";
import { PageCta } from "@/components/site/page-cta";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "Explore 180+ undergraduate and graduate programs across six schools at Crestmont University, from engineering and health sciences to business, law, arts, and natural sciences.",
};

const schools = [
  {
    icon: Cpu,
    name: "Engineering & Technology",
    description:
      "Design intelligent systems, sustainable infrastructure, and the tools of tomorrow.",
    programs: 24,
    examples: ["Computer Science", "Mechanical Engineering", "Data Science"],
  },
  {
    icon: Briefcase,
    name: "Business & Economics",
    description:
      "Lead with evidence, build ventures, and understand markets in a global economy.",
    programs: 18,
    examples: ["Business Analytics", "Economics", "Entrepreneurship"],
  },
  {
    icon: Stethoscope,
    name: "Health Sciences",
    description:
      "Advance human health through clinical practice, public policy, and discovery.",
    programs: 21,
    examples: ["Nursing", "Public Health", "Biomedical Science"],
  },
  {
    icon: Scale,
    name: "Law & Public Policy",
    description:
      "Study justice, governance, and the institutions that shape civic life.",
    programs: 12,
    examples: ["Law & Society", "Public Policy", "Global Affairs"],
  },
  {
    icon: Palette,
    name: "Arts & Design",
    description:
      "Create work that moves people, from studio practice to digital media.",
    programs: 16,
    examples: ["Digital Media", "Studio Art", "Music Performance"],
  },
  {
    icon: FlaskConical,
    name: "Natural Sciences",
    description:
      "Ask fundamental questions in labs equipped for the next generation of research.",
    programs: 19,
    examples: ["Environmental Science", "Neuroscience", "Chemistry"],
  },
];

const degreePaths = [
  {
    icon: GraduationCap,
    title: "Undergraduate",
    duration: "4 years · Full-time",
    description:
      "Bachelor of Arts, Bachelor of Science, and Bachelor of Fine Arts degrees built on a shared liberal arts core and deep major study.",
    points: ["120 credits", "Study abroad options", "Double majors welcome"],
  },
  {
    icon: FlaskConical,
    title: "Graduate",
    duration: "1–5 years · Flexible",
    description:
      "Master's, doctoral, and professional degrees with funded research assistantships and evening or hybrid options.",
    points: ["M.A., M.S., M.B.A., Ph.D.", "Funded assistantships", "Thesis or capstone"],
  },
  {
    icon: Globe,
    title: "Online & Professional",
    duration: "Self-paced · Hybrid",
    description:
      "Career-focused certificates and part-time degrees designed for working professionals, with the same faculty who teach on campus.",
    points: ["Graduate certificates", "Evening cohorts", "Stackable credentials"],
  },
];

const supports = [
  {
    icon: Handshake,
    title: "Mentorship that matters",
    description:
      "Small classes and a dedicated faculty adviser from your very first semester.",
  },
  {
    icon: FlaskConical,
    title: "Research from year one",
    description:
      "Join funded projects in labs, archives, studios, and communities—no waiting your turn.",
  },
  {
    icon: Globe,
    title: "A global classroom",
    description:
      "Study abroad and field research with 90+ partner institutions across 62 countries.",
  },
  {
    icon: Briefcase,
    title: "Careers, not just degrees",
    description:
      "Coaching, internships, and a network of 3,000+ employer partners to launch your path.",
  },
];

const calendar = [
  { label: "Fall semester begins", date: "August 24, 2026" },
  { label: "Add/drop deadline", date: "September 4, 2026" },
  { label: "Spring semester begins", date: "January 12, 2026" },
  { label: "Final examinations", date: "December 7–11, 2026" },
];

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Academics"
        breadcrumb="Academics"
        title="Find the program that fits your ambition."
        description="Six schools. More than 180 pathways. Every one of them built around mentorship, hands-on learning, and the questions you want to answer."
      >
        <Link
          href="/apply"
          className={cn(
            buttonVariants(),
            "h-12 gap-2 rounded-lg px-6 text-sm font-semibold shadow-sm shadow-primary/20",
          )}
        >
          Apply now
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <Link
          href="/admissions"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-12 gap-2 rounded-lg border-border px-6 text-sm font-semibold hover:bg-muted",
          )}
        >
          Admissions & aid
        </Link>
      </PageHero>

      <section
        aria-label="Academics at a glance"
        className="border-b border-border/60 bg-muted/30"
      >
        <Container>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-border/70">
            {[
              { value: "180+", label: "Academic programs" },
              { value: "6", label: "Schools & colleges" },
              { value: "1:11", label: "Faculty–student ratio" },
              { value: "90+", label: "Global partner institutions" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col-reverse gap-2 lg:px-8 lg:first:pl-0 lg:last:pr-0"
              >
                <dt className="text-sm leading-snug text-muted-foreground">
                  {stat.label}
                </dt>
                <dd className="font-heading text-4xl font-semibold tracking-tight text-foreground">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section id="schools" className="scroll-mt-24 py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Schools & colleges"
            title="Six schools. Endless directions."
            description="Each school pairs rigorous academics with real-world application, so you graduate ready to contribute from day one."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {schools.map((school) => (
              <article
                key={school.name}
                className="flex flex-col rounded-2xl border border-border/70 bg-card p-6 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
                    <school.icon
                      className="size-6"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {school.programs} programs
                  </span>
                </div>
                <h2 className="mt-5 font-heading text-xl font-semibold tracking-tight">
                  {school.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {school.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {school.examples.map((example) => (
                    <li
                      key={example}
                      className="rounded-full border border-border/70 bg-muted/50 px-2.5 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {example}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-border/60 bg-muted/25 py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Degree paths"
            title="A path for every stage of your career."
            description="Whether you're starting out, deepening expertise, or advancing in your profession, Crestmont has a program built to meet you where you are."
          />

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {degreePaths.map((path) => (
              <article
                key={path.title}
                className="flex flex-col rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-7"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
                  <path.icon
                    className="size-6"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-5 font-heading text-2xl font-semibold tracking-tight">
                  {path.title}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  {path.duration}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {path.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-border/70 pt-5 text-sm text-foreground/85">
                  {path.points.map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-gold"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="support" className="scroll-mt-24 py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Academic support"
            title="Built to help you go further."
            description="From your first-year seminar to your final capstone, you'll have advisers, faculty, and resources in your corner."
          />

          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {supports.map((support) => (
              <li key={support.title}>
                <span className="inline-grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                  <support.icon
                    className="size-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold tracking-tight">
                  {support.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {support.description}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section
        id="calendar"
        className="scroll-mt-24 border-t border-border/60 bg-muted/25 py-20 lg:py-28"
      >
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <SectionHeading
            eyebrow="Academic calendar"
            title="Key dates for the 2026–27 year."
            description="Plan your semester around these milestones. Current students can find the full calendar and exam schedules in the student portal."
          />

          <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-2.5">
              <CalendarDays className="size-4 text-primary" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-foreground">
                Semester milestones
              </h3>
            </div>
            <dl className="mt-5 divide-y divide-border/70">
              {calendar.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <dt className="text-sm font-medium text-foreground">
                    {item.label}
                  </dt>
                  <dd className="text-sm text-muted-foreground">
                    {item.date}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Dates are subject to change. Official deadlines are published by
              the Office of the Registrar.
            </p>
          </div>
        </Container>
      </section>

      <div className="pt-20 lg:pt-28">
        <PageCta
          eyebrow="Ready to choose?"
          title="Your next chapter starts with one application."
          description="Explore your options, talk with an admissions counselor, or apply today—our team is here to help at every step."
          primaryAction={{ label: "Start your application", href: "/apply" }}
          secondaryAction={{ label: "Admissions & aid", href: "/admissions" }}
        />
      </div>
    </>
  );
}
