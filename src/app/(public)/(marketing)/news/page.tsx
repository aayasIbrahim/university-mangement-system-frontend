import {
  ArrowRight,
  CalendarDays,
  Clock,
  Mail,
  MapPin,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/site/container";
import { PageCta } from "@/components/site/page-cta";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";

export const metadata: Metadata = {
  title: "News & Events",
  description:
    "The latest news, research stories, and upcoming events at Crestmont University—from campus traditions to breakthroughs shaping our community.",
};

const featured = {
  category: "Research",
  date: "March 4, 2026",
  readTime: "4 min read",
  title: "Crestmont opens new Center for Climate Innovation",
  excerpt:
    "The $48 million facility brings together engineers, ecologists, and policy researchers to turn climate science into practical, community-led solutions. Its first projects focus on urban heat, coastal resilience, and clean energy storage.",
  image: "/images/campus-hero.jpg",
  imageAlt: "The Crestmont University campus on a clear morning",
};

const stories = [
  {
    category: "Campus",
    date: "May 18, 2026",
    readTime: "3 min read",
    title: "Class of 2026 celebrates commencement on the main quad",
    excerpt:
      "More than 5,400 graduates crossed the stage as families, faculty, and alumni gathered for Crestmont's 134th commencement.",
    image: "/images/graduation.jpg",
    imageAlt: "Graduates celebrating at Crestmont commencement",
  },
  {
    category: "Research",
    date: "April 22, 2026",
    readTime: "2 min read",
    title: "Engineering students win regional robotics championship",
    excerpt:
      "A team of undergraduates took top honors with an autonomous rover designed to inspect and repair campus infrastructure.",
    image: "/images/library.jpg",
    imageAlt: "A quiet aisle between tall bookshelves in the university library",
  },
  {
    category: "Arts & Design",
    date: "March 27, 2026",
    readTime: "3 min read",
    title: "Student designers unveil mural for the library wing",
    excerpt:
      "The 40-foot piece, chosen through a campus-wide competition, celebrates the many languages spoken in the Crestmont community.",
    image: "/images/campus-life.jpg",
    imageAlt: "Students collaborating around a table on campus",
  },
  {
    category: "Community",
    date: "February 19, 2026",
    readTime: "3 min read",
    title: "Record number of students study abroad in 62 countries",
    excerpt:
      "Nearly one in three juniors spent a semester overseas this year, supported by expanded scholarships and new partner institutions.",
  },
  {
    category: "Research",
    date: "February 5, 2026",
    readTime: "5 min read",
    title: "New grant funds clean-water research across three continents",
    excerpt:
      "A cross-disciplinary team will partner with local communities to design low-cost filtration systems for rural schools.",
  },
  {
    category: "Student Life",
    date: "January 28, 2026",
    readTime: "2 min read",
    title: "Crestmont launches 24/7 peer support network",
    excerpt:
      "A new student-led initiative connects first-year students with trained upper-class mentors any time of day or night.",
  },
];

const events = [
  {
    month: "Apr",
    day: "12",
    title: "Spring Open House",
    type: "Admissions",
    location: "On campus",
    time: "9:00 a.m.",
  },
  {
    month: "Apr",
    day: "25",
    title: "Cardinal Athletics Family Day",
    type: "Athletics",
    location: "Crestmont Stadium",
    time: "11:00 a.m.",
  },
  {
    month: "May",
    day: "08",
    title: "Climate Innovation Symposium",
    type: "Research",
    location: "Hybrid",
    time: "1:30 p.m.",
  },
  {
    month: "Jun",
    day: "20",
    title: "Alumni Reunion Weekend",
    type: "Alumni",
    location: "Main quad",
    time: "All day",
  },
  {
    month: "Jul",
    day: "18",
    title: "Summer Research Showcase",
    type: "Research",
    location: "Science Center",
    time: "10:00 a.m.",
  },
  {
    month: "Aug",
    day: "30",
    title: "Fall Welcome Festival",
    type: "Student life",
    location: "Main quad",
    time: "4:00 p.m.",
  },
];

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="News & Events"
        breadcrumb="News & Events"
        title="What's happening at Crestmont."
        description="Research breakthroughs, campus traditions, and the conversations shaping our community. Stay up to date with the latest stories and upcoming events."
      >
        <Link
          href="/contact"
          className="inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/20 transition-colors hover:bg-primary/80"
        >
          <Mail className="size-4" aria-hidden="true" />
          Ask about events
        </Link>
        <a
          href="mailto:events@crestmont.edu"
          className="inline-flex h-12 items-center gap-2 rounded-lg border border-border px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
        >
          events@crestmont.edu
        </a>
      </PageHero>

      <section className="py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Featured story"
            title="Research that reaches the community."
            description="Stories about the people and ideas moving Crestmont forward."
          />

          <article className="mt-12 grid overflow-hidden rounded-3xl border border-border/70 bg-card shadow-sm lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative min-h-[16rem] lg:min-h-[24rem]">
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
              <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-primary backdrop-blur">
                {featured.category}
              </span>
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="size-3.5" aria-hidden="true" />
                  {featured.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-3.5" aria-hidden="true" />
                  {featured.readTime}
                </span>
              </div>
              <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl sm:leading-snug">
                {featured.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {featured.excerpt}
              </p>
              <Link
                href="/academics"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
              >
                Explore research programs
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </article>
        </Container>
      </section>

      <section className="border-y border-border/60 bg-muted/25 py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Latest news"
            title="Stories from around campus."
            description="Achievements, discoveries, and moments that define life at Crestmont."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {stories.map((story) => (
              <article
                key={story.title}
                className="flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm"
              >
                {story.image ? (
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={story.image}
                      alt={story.imageAlt ?? ""}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                ) : null}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
                    <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-primary">
                      {story.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="size-3.5" aria-hidden="true" />
                      {story.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="size-3.5" aria-hidden="true" />
                      {story.readTime}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-semibold leading-snug tracking-tight">
                    {story.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {story.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="events" className="scroll-mt-24 py-20 lg:py-28">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Upcoming events"
              title="Mark your calendar."
              description="Open houses, lectures, performances, and traditions—everyone is welcome at Crestmont events."
            />
            <a
              href="mailto:events@crestmont.edu"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            >
              Request the full calendar
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <li
                key={event.title}
                className="flex gap-5 rounded-2xl border border-border/70 bg-card p-6 shadow-sm"
              >
                <div className="grid h-fit w-14 shrink-0 place-items-center rounded-xl border border-border/70 bg-muted/50 py-2">
                  <span className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-primary">
                    {event.month}
                  </span>
                  <span className="font-heading text-xl font-semibold leading-tight">
                    {event.day}
                  </span>
                </div>
                <div className="min-w-0">
                  <span className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-primary">
                    {event.type}
                  </span>
                  <h3 className="mt-1 font-heading text-lg font-semibold leading-snug tracking-tight">
                    {event.title}
                  </h3>
                  <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="size-3.5" aria-hidden="true" />
                      {event.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="size-3.5" aria-hidden="true" />
                      {event.time}
                    </span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <PageCta
        eyebrow="Stay connected"
        title="Never miss a Crestmont moment."
        description="Subscribe to our monthly newsletter for stories, research updates, and event invitations—or reach out to our events team directly."
        primaryAction={{ label: "Contact the events team", href: "/contact" }}
        secondaryAction={{
          label: "Email events@crestmont.edu",
          href: "mailto:events@crestmont.edu",
          icon: Mail,
        }}
      />
    </>
  );
}
