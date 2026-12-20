import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Cpu,
  FlaskConical,
  Palette,
  Scale,
  Stethoscope,
} from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";

const schools = [
  {
    icon: Cpu,
    name: "Engineering & Technology",
    description:
      "Design intelligent systems, sustainable infrastructure, and the tools of tomorrow.",
    programs: 24,
  },
  {
    icon: Briefcase,
    name: "Business & Economics",
    description:
      "Lead with evidence, build ventures, and understand markets in a global economy.",
    programs: 18,
  },
  {
    icon: Stethoscope,
    name: "Health Sciences",
    description:
      "Advance human health through clinical practice, public policy, and discovery.",
    programs: 21,
  },
  {
    icon: Scale,
    name: "Law & Public Policy",
    description:
      "Study justice, governance, and the institutions that shape civic life.",
    programs: 12,
  },
  {
    icon: Palette,
    name: "Arts & Design",
    description:
      "Create work that moves people, from studio practice to digital media.",
    programs: 16,
  },
  {
    icon: FlaskConical,
    name: "Natural Sciences",
    description:
      "Ask fundamental questions in labs equipped for the next generation of research.",
    programs: 19,
  },
];

export function Programs() {
  return (
    <section id="academics" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Academics"
            title="Find the program that fits your ambition."
            description="Six schools. More than 180 pathways. Every one of them built around mentorship, hands-on learning, and the questions you want to answer."
          />
          <Link
            href="/academics"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
          >
            View all programs
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {schools.map((school) => (
            <Link
              key={school.name}
              href="/academics#schools"
              className="group flex flex-col rounded-2xl border border-border/70 bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <school.icon
                    className="size-6"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <ArrowUpRight
                  className="size-4 text-muted-foreground/50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight">
                {school.name}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {school.description}
              </p>
              <p className="mt-5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                {school.programs} programs
              </p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
