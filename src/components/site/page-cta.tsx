import { ArrowRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Container } from "./container";

type CtaAction = {
  label: string;
  href: string;
  icon?: LucideIcon;
};

type PageCtaProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primaryAction: CtaAction;
  secondaryAction?: CtaAction;
};

function ActionLink({
  action,
  variant,
}: {
  action: CtaAction;
  variant: "primary" | "secondary";
}) {
  const Icon = action.icon;
  const className = cn(
    buttonVariants(),
    "h-12 gap-2 rounded-lg px-6 text-sm font-semibold",
    variant === "primary"
      ? "bg-primary-foreground text-primary hover:bg-primary-foreground/90"
      : "border-white/30 bg-transparent text-primary-foreground hover:bg-white/10 hover:text-primary-foreground",
  );
  const content = (
    <>
      {Icon ? <Icon className="size-4" aria-hidden="true" /> : null}
      {action.label}
      {Icon ? null : <ArrowRight className="size-4" aria-hidden="true" />}
    </>
  );

  if (action.href.startsWith("/")) {
    return (
      <Link href={action.href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <a href={action.href} className={className}>
      {content}
    </a>
  );
}

export function PageCta({
  eyebrow = "Take the next step",
  title,
  description,
  primaryAction,
  secondaryAction,
}: PageCtaProps) {
  return (
    <section className="pb-20 lg:pb-28">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-primary px-6 py-12 text-primary-foreground sm:px-10 lg:px-14 lg:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute -right-20 -top-24 size-80 rounded-full border border-white/10" />
            <div className="absolute -right-10 -top-10 size-56 rounded-full border border-white/10" />
            <div className="absolute -bottom-24 -left-16 size-72 rounded-full bg-gold/15 blur-3xl" />
          </div>

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground/70">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-gold"
                />
                {eyebrow}
              </p>
              <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-primary-foreground/75">
                {description}
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
              <ActionLink action={primaryAction} variant="primary" />
              {secondaryAction ? (
                <ActionLink action={secondaryAction} variant="secondary" />
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
