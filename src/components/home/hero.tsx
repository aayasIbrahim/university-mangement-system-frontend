import {
  ArrowRight,
  ArrowUpRight,
  Award,
  GraduationCap,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/site/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const highlights = [
  { icon: Award, label: "Top 15 public university" },
  { icon: Users, label: "1:11 faculty–student ratio" },
  { icon: GraduationCap, label: "96% graduate outcomes" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
        <div className="absolute -right-32 -top-32 size-[32rem] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-24 size-[28rem] rounded-full bg-gold/10 blur-3xl" />
      </div>

      <Container className="relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
        <div className="max-w-2xl">
          <Link
            href="/admissions"
            className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
          >
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-gold" />
            </span>
            Fall 2026 admissions are open
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>

          <h1 className="mt-6 font-heading text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-[4.15rem]">
            Where curiosity
            <span className="block text-primary">becomes impact.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            At Crestmont, you&apos;ll learn from scholars who shape their
            fields, join a community that spans the globe, and build a future
            with purpose. One campus. Endless directions.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/apply"
              className={cn(
                buttonVariants(),
                "h-12 gap-2 rounded-lg px-6 text-sm font-semibold shadow-sm shadow-primary/20 transition-transform hover:-translate-y-0.5",
              )}
            >
              Start your application
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/academics"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-12 gap-2 rounded-lg border-border px-6 text-sm font-semibold hover:bg-muted",
              )}
            >
              Explore programs
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border/70 pt-6">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2.5 text-sm text-muted-foreground"
              >
                <item.icon
                  className="size-4 text-primary"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                {item.label}
              </div>
            ))}
          </div>
        </div>

        <div className="relative w-full max-w-xl lg:justify-self-end">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border/60 shadow-2xl shadow-primary/10 sm:aspect-square lg:aspect-[4/5]">
            <Image
              src="/images/campus-hero.jpg"
              alt="The historic Crestmont University campus on a clear autumn morning"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-2xl border border-white/20 bg-white/10 p-4 text-white backdrop-blur-md sm:inset-x-5 sm:bottom-5">
              <div>
                <p className="text-[0.65rem] uppercase tracking-[0.2em] text-white/70">
                  Crestmont campus
                </p>
                <p className="mt-1 font-heading text-lg font-semibold">
                  A place to belong
                </p>
              </div>
              <Link
                href="/campus-life"
                aria-label="Explore campus life"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-primary transition-transform hover:scale-105"
              >
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="absolute -left-3 top-8 hidden rounded-2xl border border-border/70 bg-background/95 p-4 shadow-xl backdrop-blur sm:block">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-primary/10 text-primary">
                <Award className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">Ranked</p>
                <p className="font-heading text-lg font-semibold leading-none">
                  #12 in the nation
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -right-2 hidden rounded-2xl border border-border/70 bg-background/95 p-4 shadow-xl backdrop-blur sm:block">
            <p className="text-xs text-muted-foreground">
              Class of 2025 outcomes
            </p>
            <div className="mt-2 flex items-center gap-3">
              <p className="font-heading text-2xl font-semibold leading-none text-primary">
                96%
              </p>
              <p className="max-w-[8.5rem] text-xs leading-snug text-muted-foreground">
                employed or in graduate school within 6 months
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
