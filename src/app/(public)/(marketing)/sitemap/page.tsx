import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/site/container";
import { PageHero } from "@/components/site/page-hero";

export const metadata: Metadata = {
  title: "Sitemap",
  description:
    "Browse every section of the Crestmont University website, from academics and admissions to campus life, news, and student resources.",
};

const groups = [
  {
    title: "Explore Crestmont",
    links: [
      { label: "Home", href: "/", description: "Crestmont University homepage" },
      {
        label: "About",
        href: "/about",
        description: "Our history, mission, values, and leadership",
      },
      {
        label: "Academics",
        href: "/academics",
        description: "Schools, degree paths, and academic support",
      },
      {
        label: "Admissions",
        href: "/admissions",
        description: "How to apply, deadlines, requirements, and aid",
      },
      {
        label: "Campus Life",
        href: "/campus-life",
        description: "Housing, dining, athletics, traditions, and student organizations",
      },
      {
        label: "News & Events",
        href: "/news",
        description: "Latest stories and upcoming campus events",
      },
      {
        label: "Contact",
        href: "/contact",
        description: "Department directory, address, and campus visits",
      },
    ],
  },
  {
    title: "Portals & applications",
    links: [
      {
        label: "Apply now",
        href: "/apply",
        description: "Start your Crestmont application",
      },
      {
        label: "Student login",
        href: "/login",
        description: "Sign in to your student or staff account",
      },
      {
        label: "Create an account",
        href: "/register",
        description: "Register for the Crestmont portal",
      },
      {
        label: "Student portal",
        href: "/student",
        description: "Courses, grades, attendance, and billing",
      },
    ],
  },
  {
    title: "Legal",
    links: [
      {
        label: "Privacy Policy",
        href: "/privacy",
        description: "How we collect, use, and protect information",
      },
      {
        label: "Terms of Use",
        href: "/terms",
        description: "Terms governing use of our websites and services",
      },
      {
        label: "Sitemap",
        href: "/sitemap",
        description: "Overview of all public pages",
      },
    ],
  },
];

export default function SitemapPage() {
  return (
    <>
      <PageHero
        eyebrow="Sitemap"
        breadcrumb="Sitemap"
        title="Find your way around."
        description="A complete overview of Crestmont University's public pages, from academics and admissions to portals and legal information."
      />

      <section className="py-20 lg:py-28">
        <Container className="space-y-14">
          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="font-heading text-2xl font-semibold tracking-tight">
                {group.title}
              </h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {group.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group flex items-start justify-between gap-4 rounded-2xl border border-border/70 bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
                  >
                    <div>
                      <h3 className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                        {link.label}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {link.description}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="mt-0.5 size-4 shrink-0 text-muted-foreground/60 transition-colors group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </Container>
      </section>
    </>
  );
}
