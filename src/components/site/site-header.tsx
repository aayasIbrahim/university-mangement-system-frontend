"use client";

import {
  ArrowRight,
  Mail,
  Menu,
  Phone,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Container } from "./container";
import { Logo } from "./logo";

const navigation = [
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Campus Life", href: "/campus-life" },
  { label: "News & Events", href: "/news" },
  { label: "Contact", href: "/contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (media.matches) {
        setOpen(false);
      }
    };

    media.addEventListener("change", onChange);

    return () => media.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <div className="hidden bg-primary text-primary-foreground lg:block">
        <Container className="flex h-9 items-center justify-between gap-6 text-[0.7rem] font-medium tracking-wide">
          <Link
            href="/admissions"
            className="inline-flex items-center gap-2 text-primary-foreground/90 transition-colors hover:text-primary-foreground"
          >
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-gold"
            />
            <span>Fall 2026 applications are open · Apply by March 15</span>
            <ArrowRight className="size-3" aria-hidden="true" />
          </Link>
          <div className="flex items-center gap-6 text-primary-foreground/80">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-primary-foreground"
            >
              <ShieldCheck className="size-3" aria-hidden="true" />
              Admin Portal
            </Link>
            <a
              href="tel:+15550123456"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-primary-foreground"
            >
              <Phone className="size-3" aria-hidden="true" />
              +1 (555) 012-3456
            </a>
            <a
              href="mailto:admissions@crestmont.edu"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-primary-foreground"
            >
              <Mail className="size-3" aria-hidden="true" />
              admissions@crestmont.edu
            </a>
          </div>
        </Container>
      </div>

      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-md supports-[backdrop-filter]:bg-background/80">
        <Container className="relative z-50 flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
          <Logo />

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 lg:flex"
          >
            {navigation.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-primary after:transition-transform hover:text-foreground hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
                    active
                      ? "text-foreground after:scale-x-100"
                      : "text-muted-foreground after:scale-x-0",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/student"
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:inline-flex"
            >
              <UserRound className="size-4" aria-hidden="true" />
              Student Portal
            </Link>
            <Link
              href="/apply"
              className={cn(
                buttonVariants(),
                "hidden h-9 gap-1.5 rounded-lg px-4 text-sm font-semibold shadow-sm shadow-primary/20 sm:inline-flex",
              )}
            >
              Apply now
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
              className="grid size-10 place-items-center rounded-lg border border-border/80 text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 lg:hidden"
            >
              {open ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </Container>

        {open ? (
          <>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="fixed inset-x-0 bottom-0 top-16 z-40 bg-foreground/25 backdrop-blur-sm lg:hidden"
            />
            <div
              id="mobile-menu"
              className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-background shadow-2xl lg:hidden"
            >
              <Container className="py-5">
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col divide-y divide-border/70"
                >
                  {navigation.map((item) => {
                    const active =
                      pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between py-3.5 text-base font-medium transition-colors hover:text-primary",
                          active ? "text-primary" : "text-foreground",
                        )}
                      >
                        {item.label}
                        <ArrowRight
                          className="size-4 text-muted-foreground"
                          aria-hidden="true"
                        />
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-5 grid gap-2.5">
                  <Link
                    href="/apply"
                    onClick={() => setOpen(false)}
                    className={cn(
                      buttonVariants(),
                      "h-11 gap-2 rounded-lg px-5 text-sm font-semibold",
                    )}
                  >
                    Start your application
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/student"
                    onClick={() => setOpen(false)}
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "h-11 gap-2 rounded-lg border-border px-5 text-sm font-semibold",
                    )}
                  >
                    <UserRound className="size-4" aria-hidden="true" />
                    Student Portal
                  </Link>
                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "h-11 gap-2 rounded-lg border-border px-5 text-sm font-semibold",
                    )}
                  >
                    <ShieldCheck className="size-4" aria-hidden="true" />
                    Admin Portal
                  </Link>
                </div>

                <div className="mt-5 space-y-2.5 border-t border-border/70 pt-5 text-sm text-muted-foreground">
                  <a
                    href="tel:+15550123456"
                    className="flex items-center gap-2.5 transition-colors hover:text-foreground"
                  >
                    <Phone className="size-4" aria-hidden="true" />
                    +1 (555) 012-3456
                  </a>
                  <a
                    href="mailto:admissions@crestmont.edu"
                    className="flex items-center gap-2.5 transition-colors hover:text-foreground"
                  >
                    <Mail className="size-4" aria-hidden="true" />
                    admissions@crestmont.edu
                  </a>
                </div>
              </Container>
            </div>
          </>
        ) : null}
      </header>
    </>
  );
}
