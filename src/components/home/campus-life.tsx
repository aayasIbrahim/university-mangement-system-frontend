import { ArrowRight, House, Trophy, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";

const experiences = [
  {
    icon: House,
    title: "Live on campus",
    description:
      "Nine residence communities with study lounges, shared kitchens, and resident advisers who know your name.",
  },
  {
    icon: Users,
    title: "Find your people",
    description:
      "More than 120 student organizations, club sports, and service groups—or start the one that's missing.",
  },
  {
    icon: Trophy,
    title: "Compete and create",
    description:
      "24 varsity teams, a thriving performing arts scene, and makerspaces open late into the night.",
  },
];

export function CampusLife() {
  return (
    <section
      id="campus-life"
      className="relative isolate scroll-mt-24 overflow-hidden bg-primary text-primary-foreground"
    >
      <Image
        src="/images/graduation.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/60"
      />

      <Container className="relative py-20 lg:py-28">
        <div className="max-w-2xl">
          <SectionHeading
            eyebrow="Campus life"
            title="More than a campus. A community."
            description="Between classes, Crestmont is a place to live, make friends, and try things you've never tried before. The people are what you'll remember."
            tone="inverse"
          />
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {experiences.map((experience) => (
            <div
              key={experience.title}
              className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-white/15 text-gold">
                <experience.icon
                  className="size-5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>
              <h3 className="mt-5 font-heading text-xl font-semibold">
                {experience.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">
                {experience.description}
              </p>
            </div>
          ))}
        </div>

        <Link
          href="/campus-life"
          className="group mt-10 inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-white/10"
        >
          Explore student life
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </Container>
    </section>
  );
}
