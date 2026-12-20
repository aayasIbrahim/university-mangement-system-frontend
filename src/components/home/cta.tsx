import { ArrowRight, Check, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/site/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const assurances = [
  "No application fee",
  "Merit scholarships up to full tuition",
  "Rolling decisions in 4–6 weeks",
];

export function Cta() {
  return (
    <section id="apply" className="scroll-mt-24 pb-20 lg:pb-28">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-primary px-6 py-14 text-primary-foreground sm:px-10 lg:px-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute -right-20 -top-24 size-80 rounded-full border border-white/10" />
            <div className="absolute -right-10 -top-10 size-56 rounded-full border border-white/10" />
            <div className="absolute -bottom-24 -left-16 size-72 rounded-full bg-gold/15 blur-3xl" />
          </div>

          <div className="relative grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-center">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground/70">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-gold"
                />
                Admissions 2026
              </p>
              <h2 className="mt-3 max-w-xl font-heading text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
                Your future starts here.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/75">
                Join a community that will challenge your thinking and back your
                ambition. Applications for Fall 2026 are open now.
              </p>

              <ul className="mt-6 flex flex-col gap-2.5 text-sm text-primary-foreground/85 sm:flex-row sm:flex-wrap sm:gap-x-6">
                {assurances.map((assurance) => (
                  <li key={assurance} className="flex items-center gap-2">
                    <Check
                      className="size-4 text-gold"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    {assurance}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <Link
                href="/apply"
                className={cn(
                  buttonVariants(),
                  "h-12 gap-2 rounded-lg bg-primary-foreground px-6 text-sm font-semibold text-primary hover:bg-primary-foreground/90",
                )}
              >
                Start your application
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-12 gap-2 rounded-lg border-white/30 bg-transparent px-6 text-sm font-semibold text-primary-foreground hover:bg-white/10 hover:text-primary-foreground",
                )}
              >
                <Mail className="size-4" aria-hidden="true" />
                Request information
              </Link>
              <p className="mt-1 flex items-center justify-center gap-2 text-xs text-primary-foreground/60">
                <Phone className="size-3.5" aria-hidden="true" />
                Questions?{" "}
                <a
                  href="tel:+15550123456"
                  className="font-medium text-primary-foreground/85 underline-offset-4 hover:underline"
                >
                  +1 (555) 012-3456
                </a>
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
