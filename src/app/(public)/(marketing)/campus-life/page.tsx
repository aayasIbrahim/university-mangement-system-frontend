import {
  ArrowRight,
  CalendarHeart,
  Dumbbell,
  HeartPulse,
  House,
  Sparkles,
  Trophy,
  UtensilsCrossed,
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
  title: "Campus Life",
  description:
    "Life at Crestmont University: residence communities, 120+ student organizations, varsity athletics, dining, wellness, and traditions that bring the campus together.",
};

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

const gallery = [
  {
    src: "/images/campus-life.jpg",
    alt: "Students collaborating around a table on campus",
    className: "sm:col-span-2 sm:row-span-2",
  },
  {
    src: "/images/library.jpg",
    alt: "A quiet aisle between tall bookshelves in the university library",
    className: "",
  },
  {
    src: "/images/graduation.jpg",
    alt: "Graduates celebrating together at commencement",
    className: "",
  },
  {
    src: "/images/campus-hero.jpg",
    alt: "The historic Crestmont University campus on a clear morning",
    className: "sm:col-span-3",
  },
];

const lifeAreas = [
  {
    icon: House,
    title: "Housing",
    description:
      "First-year students live in one of nine themed residence communities, each with live-in staff, study spaces, and community kitchens. Upper-class students can choose apartments, suites, or language houses.",
  },
  {
    icon: UtensilsCrossed,
    title: "Dining",
    description:
      "Three dining halls, five cafés, and a late-night market serve locally sourced meals, with vegetarian, vegan, halal, and allergen-aware options every day.",
  },
  {
    icon: HeartPulse,
    title: "Health & wellness",
    description:
      "On-campus health services, confidential counseling, a 24/7 support line, and recreation programs help you stay well and balanced.",
  },
];

const traditions = [
  {
    month: "Sep",
    title: "Fall Fest",
    description:
      "A welcome carnival on the main quad with food trucks, student performances, and the annual club fair.",
  },
  {
    month: "Dec",
    title: "Midnight Breakfast",
    description:
      "Faculty and staff serve pancakes to students during finals week—a beloved Crestmont study break.",
  },
  {
    month: "Apr",
    title: "Spring Showcase",
    description:
      "A campus-wide festival of research, art, design, and music, open to the whole community.",
  },
  {
    month: "Oct",
    title: "Founders' Day",
    description:
      "Honoring the university's 1892 founding with a keynote lecture and a day of community service.",
  },
];

export default function CampusLifePage() {
  return (
    <>
      <PageHero
        eyebrow="Campus Life"
        breadcrumb="Campus Life"
        title="More than a campus. A community."
        description="Between classes, Crestmont is a place to live, make friends, and try things you've never tried before. The people are what you'll remember."
      >
        <Link
          href="/contact#visit"
          className={cn(
            buttonVariants(),
            "h-12 gap-2 rounded-lg px-6 text-sm font-semibold shadow-sm shadow-primary/20",
          )}
        >
          Plan a visit
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <Link
          href="/academics"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-12 gap-2 rounded-lg border-border px-6 text-sm font-semibold hover:bg-muted",
          )}
        >
          Explore academics
        </Link>
      </PageHero>

      <section className="py-20 lg:py-28">
        <Container>
          <div className="grid auto-rows-[11rem] grid-cols-1 gap-4 sm:grid-cols-3 sm:auto-rows-[12rem] lg:auto-rows-[13rem]">
            {gallery.map((image) => (
              <div
                key={image.src}
                className={cn(
                  "relative overflow-hidden rounded-2xl border border-border/60 shadow-sm",
                  image.className,
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-border/60 bg-muted/25 py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Student experience"
            title="Find your place here."
            description="College is more than what happens in the classroom. It's the late-night conversations, the first time you lead a team, and the friends who become family."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {experiences.map((experience) => (
              <div
                key={experience.title}
                className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
                  <experience.icon
                    className="size-6"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight">
                  {experience.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {experience.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Day-to-day life"
            title="Everything you need, close to home."
            description="From your residence hall to the dining hall to the wellness center, campus is designed to make daily life a little easier."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {lifeAreas.map((area) => (
              <article
                key={area.title}
                className="flex flex-col rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-8"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
                  <area.icon
                    className="size-6"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-5 font-heading text-2xl font-semibold tracking-tight">
                  {area.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section
        id="athletics"
        className="relative isolate scroll-mt-24 overflow-hidden bg-primary py-20 text-primary-foreground lg:py-28"
      >
        <Image
          src="/images/graduation.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/75"
        />

        <Container className="relative">
          <SectionHeading
            eyebrow="Athletics & recreation"
            tone="inverse"
            title="Cheer, play, move."
            description="Crestmont competes in 24 varsity sports and fields more than 30 club and intramural teams. Our recreation center is open to every student, from first-time climbers to seasoned athletes."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {[
              {
                icon: Trophy,
                title: "24 varsity teams",
                detail:
                  "Support the Cardinals at home games, or walk on and earn your place.",
              },
              {
                icon: Dumbbell,
                title: "Recreation center",
                detail:
                  "Two gyms, a pool, climbing wall, fitness studios, and outdoor adventure trips.",
              },
              {
                icon: Users,
                title: "Club & intramural sports",
                detail:
                  "From ultimate frisbee to esports, there's a team for every interest.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-white/15 text-gold">
                  <item.icon
                    className="size-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-5 font-heading text-xl font-semibold">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Traditions"
            title="The moments you'll remember."
            description="Every year, students look forward to these campus traditions—and a few surprises along the way."
          />

          <ol className="mt-12 grid gap-5 sm:grid-cols-2">
            {traditions.map((tradition) => (
              <li
                key={tradition.title}
                className="flex gap-5 rounded-2xl border border-border/70 bg-card p-6 shadow-sm"
              >
                <div className="grid w-14 shrink-0 place-items-center self-start rounded-xl border border-border/70 bg-muted/50 py-2">
                  <span className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-primary">
                    {tradition.month}
                  </span>
                  <CalendarHeart
                    className="mt-1.5 size-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold tracking-tight">
                    {tradition.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {tradition.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-border/70 bg-muted/40 p-5 sm:p-6">
            <Sparkles
              className="mt-0.5 size-5 shrink-0 text-primary"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">
                120+ student organizations.
              </span>{" "}
              If you don't see the club you're looking for, the Center for
              Student Involvement will help you start it—with funding, advising,
              and a table at the club fair.
            </p>
          </div>
        </Container>
      </section>

      <PageCta
        eyebrow="Come visit"
        title="Picture yourself at Crestmont."
        description="Tour campus, meet current students, and see a day in the life for yourself. We'd love to show you around."
        primaryAction={{ label: "Plan a visit", href: "/contact#visit" }}
        secondaryAction={{ label: "Explore programs", href: "/academics" }}
      />
    </>
  );
}
