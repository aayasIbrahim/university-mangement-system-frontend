import {
  ArrowRight,
  BookOpen,
  Compass,
  Home,
  LifeBuoy,
  MapPin,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { Container } from "@/components/site/container";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "The page you requested could not be found. Explore Crestmont University academics, admissions, campus life, and more.",
};

const helpfulLinks = [
  {
    title: "About Crestmont",
    description: "Our history, mission, values, and leadership.",
    href: "/about",
    icon: Compass,
  },
  {
    title: "Academics",
    description: "Schools, degree programs, and academic support.",
    href: "/academics",
    icon: BookOpen,
  },
  {
    title: "Admissions",
    description: "Application steps, deadlines, tuition, and aid.",
    href: "/admissions",
    icon: ArrowRight,
  },
  {
    title: "Contact & visit",
    description: "Reach the right office or plan a campus visit.",
    href: "/contact",
    icon: MapPin,
  },
];

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main id="main-content" className="relative flex-1 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
          <div className="absolute -right-20 top-0 size-[24rem] rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -left-24 bottom-0 size-[22rem] rounded-full bg-gold/10 blur-3xl" />
        </div>

        <Container className="flex flex-col items-center py-16 text-center sm:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />
            Error 404
          </span>
          <p className="mt-8 font-heading text-7xl font-semibold leading-none tracking-tight text-foreground sm:text-8xl">
            404
          </p>
          <h1 className="mt-5 max-w-xl font-heading text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
            We couldn’t find that page
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
            The link may be broken or the page may have moved. Try one of these
            starting points instead.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Home aria-hidden="true" className="size-4" />
              Back to home
            </Link>
            <Link
              href="/admissions"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              Explore admissions
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          <div className="mt-14 grid w-full max-w-4xl gap-4 text-left sm:grid-cols-2">
            {helpfulLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-foreground group-hover:text-primary">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                      {item.description}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>

          <p className="mt-10 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <LifeBuoy aria-hidden="true" className="size-4" />
            Need help? Visit the{" "}
            <Link
              href="/sitemap"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              site map
            </Link>{" "}
            or{" "}
            <Link
              href="/contact"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              contact us
            </Link>
            .
          </p>
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}
