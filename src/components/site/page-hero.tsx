import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "./container";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  children?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-muted/20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-35 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_72%)]" />
        <div className="absolute -right-24 -top-32 size-[26rem] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 size-[24rem] rounded-full bg-gold/10 blur-3xl" />
      </div>

      <Container className="relative py-12 sm:py-16 lg:py-20">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted-foreground"
        >
          <Link href="/" className="transition-colors hover:text-primary">
            Home
          </Link>
          <ChevronRight
            className="size-3.5 text-muted-foreground/60"
            aria-hidden="true"
          />
          <span aria-current="page" className="text-foreground">
            {breadcrumb}
          </span>
        </nav>

        <p className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>

        {children ? (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>
        ) : null}
      </Container>
    </section>
  );
}
