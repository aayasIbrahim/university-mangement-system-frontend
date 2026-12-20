import {
  BookOpen,
  Compass,
  HandHeart,
  Lightbulb,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Stats } from "@/components/home/stats";
import { Container } from "@/components/site/container";
import { PageCta } from "@/components/site/page-cta";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description:
    "Discover the history, mission, values, and leadership of Crestmont University—a community of curious thinkers and bold doers since 1892.",
};

const values = [
  {
    icon: Lightbulb,
    title: "Curiosity",
    description:
      "We ask better questions, follow evidence wherever it leads, and teach students to do the same.",
  },
  {
    icon: HandHeart,
    title: "Belonging",
    description:
      "Everyone at Crestmont deserves to be known, supported, and challenged to grow.",
  },
  {
    icon: Compass,
    title: "Integrity",
    description:
      "We hold ourselves to high standards of honesty, transparency, and academic freedom.",
  },
  {
    icon: Users,
    title: "Impact",
    description:
      "We measure our work by the difference our graduates and research make in the world.",
  },
];

const milestones = [
  {
    year: "1892",
    title: "A university founded on public purpose",
    description:
      "Crestmont opens its doors with 84 students and a promise: an excellent education should be within reach of every talented learner.",
  },
  {
    year: "1928",
    title: "Graduate education begins",
    description:
      "The first master's programs launch in engineering and public policy, establishing Crestmont as a center for applied research.",
  },
  {
    year: "1965",
    title: "A campus for a changing world",
    description:
      "New schools of health sciences, arts, and design open alongside a library built to hold a million volumes.",
  },
  {
    year: "2012",
    title: "A global classroom",
    description:
      "Crestmont launches its flagship study-abroad network, now spanning 90+ partner institutions in 62 countries.",
  },
  {
    year: "2026",
    title: "The Center for Climate Innovation",
    description:
      "A $48 million facility opens to bring engineers, ecologists, and policy researchers together under one roof.",
  },
];

const leadership = [
  {
    office: "Office of the President",
    lead: "Dr. Eleanor Vance, President",
    description:
      "Leads the university's strategic direction, external partnerships, and commitment to access and excellence.",
  },
  {
    office: "Office of the Provost",
    lead: "Dr. Marcus Chen, Provost",
    description:
      "Oversees academic affairs, faculty development, and the six schools and colleges of the university.",
  },
  {
    office: "Student Affairs",
    lead: "Dr. Priya Raman, Vice President",
    description:
      "Supports student life, residence communities, health and wellness, and co-curricular programs.",
  },
  {
    office: "Research & Innovation",
    lead: "Dr. Samuel Osei, Vice Provost",
    description:
      "Advances funded research, graduate fellowships, and partnerships that turn discovery into public good.",
  },
];

const facts = [
  { label: "Founded", value: "1892" },
  { label: "Students", value: "24,000+" },
  { label: "Countries represented", value: "62" },
  { label: "Academic programs", value: "180+" },
  { label: "Faculty–student ratio", value: "1:11" },
  { label: "Alumni worldwide", value: "210,000+" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Crestmont"
        breadcrumb="About"
        title="A community of curious thinkers and bold doers."
        description="Since 1892, Crestmont University has combined the reach of a major research university with the attention of a small college. Our mission is simple: help every student turn curiosity into lasting impact."
      >
        <Link
          href="/academics"
          className={cn(
            buttonVariants(),
            "h-12 gap-2 rounded-lg px-6 text-sm font-semibold shadow-sm shadow-primary/20",
          )}
        >
          Explore academics
        </Link>
        <Link
          href="/contact#visit"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-12 gap-2 rounded-lg border-border px-6 text-sm font-semibold hover:bg-muted",
          )}
        >
          Plan a visit
        </Link>
      </PageHero>

      <Stats />

      <section className="py-20 lg:py-28">
        <Container className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border/60 shadow-xl">
              <Image
                src="/images/campus-hero.jpg"
                alt="The historic Crestmont University campus on a clear morning"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-3 hidden w-44 overflow-hidden rounded-2xl border-4 border-background shadow-xl sm:block">
              <div className="relative aspect-square">
                <Image
                  src="/images/library.jpg"
                  alt="Shelves of books in the Crestmont University library"
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Our story"
              title="More than a century of learning with purpose."
              description="What began with 84 students and a single building is now a vibrant community of more than 24,000 learners from 62 countries. Some things have never changed: our belief in access, our devotion to great teaching, and our conviction that research should serve the public good."
            />

            <ol className="mt-9 space-y-6 border-l border-border/80 pl-6">
              {milestones.map((milestone) => (
                <li key={milestone.year} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[1.9rem] top-1 grid size-4 place-items-center rounded-full border-2 border-primary bg-background"
                  />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                    {milestone.year}
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-semibold tracking-tight">
                    {milestone.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {milestone.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="border-y border-border/60 bg-muted/25 py-20 lg:py-28">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Mission & values"
            title="What guides us."
            description="Our mission is to educate thoughtful, capable graduates and create knowledge that strengthens communities. Four values shape how we do it."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="flex flex-col rounded-2xl border border-border/70 bg-card p-6 shadow-sm"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
                  <value.icon
                    className="size-6"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Crestmont at a glance"
              title="The numbers behind our community."
              description="A snapshot of the university today—and the people, programs, and partnerships that make it work."
            />
            <div className="mt-8 rounded-2xl border border-border/70 bg-card p-6">
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <BookOpen className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    Accredited and accountable
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    Crestmont University is regionally accredited and
                    publishes an annual report on student outcomes, access, and
                    affordability.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <dl className="grid gap-px overflow-hidden rounded-2xl border border-border/70 bg-border/70 sm:grid-cols-2">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-card p-6 sm:p-7">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {fact.label}
                </dt>
                <dd className="mt-2 font-heading text-3xl font-semibold tracking-tight text-foreground">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section
        id="leadership"
        className="scroll-mt-24 border-t border-border/60 bg-muted/25 py-20 lg:py-28"
      >
        <Container>
          <SectionHeading
            eyebrow="Leadership"
            title="Steady hands, shared purpose."
            description="Crestmont is led by educators and researchers who believe in the power of a public-minded university. These offices steward our academic mission and student experience."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {leadership.map((leader) => (
              <article
                key={leader.office}
                className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  {leader.office}
                </p>
                <h3 className="mt-2 font-heading text-xl font-semibold tracking-tight">
                  {leader.lead}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {leader.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <div className="pt-20 lg:pt-28">
        <PageCta
          eyebrow="Join the community"
          title="Come see what makes Crestmont different."
          description="Walk the quad, sit in on a class, and meet the people who will know your name from your first week."
          primaryAction={{ label: "Explore programs", href: "/academics" }}
          secondaryAction={{ label: "Contact us", href: "/contact" }}
        />
      </div>
    </>
  );
}
