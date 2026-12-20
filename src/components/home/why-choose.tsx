import {
  ArrowRight,
  Globe,
  HeartHandshake,
  Microscope,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";

const pillars = [
  {
    icon: HeartHandshake,
    title: "Mentorship that matters",
    description:
      "Small classes and a dedicated faculty adviser from your very first semester.",
  },
  {
    icon: Microscope,
    title: "Research from year one",
    description:
      "Join funded projects in labs, archives, studios, and communities.",
  },
  {
    icon: Globe,
    title: "A global classroom",
    description:
      "Study abroad with 90+ partner institutions across 62 countries.",
  },
  {
    icon: TrendingUp,
    title: "Careers, not just degrees",
    description:
      "Coaching, internships, and a network of 3,000+ employer partners.",
  },
];

export function WhyChoose() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden border-y border-border/60 bg-muted/25 py-20 lg:py-28"
    >
      <Container className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border/60 shadow-xl">
            <Image
              src="/images/campus-life.jpg"
              alt="Students collaborating around a table in the Crestmont library"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="absolute -bottom-8 -right-3 hidden w-44 overflow-hidden rounded-2xl border-4 border-background shadow-xl sm:block">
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

          <div className="absolute -left-3 top-6 rounded-2xl bg-primary px-5 py-4 text-primary-foreground shadow-xl sm:-left-5">
            <p className="font-heading text-3xl font-semibold leading-none">
              134
            </p>
            <p className="mt-1.5 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-primary-foreground/70">
              Years of learning
            </p>
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="Why Crestmont"
            title="An education designed around you."
            description="You won't be a number here. Crestmont pairs the resources of a major research university with the attention of a small college—so your curiosity has room to grow."
          />

          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {pillars.map((pillar) => (
              <li key={pillar.title} className="flex gap-3.5">
                <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <pillar.icon
                    className="size-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <Link
            href="/about"
            className="group mt-9 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
          >
            Discover the Crestmont experience
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}
