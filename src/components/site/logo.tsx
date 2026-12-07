import { GraduationCap } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  tone?: "default" | "inverse";
};

export function Logo({ className, tone = "default" }: LogoProps) {
  const inverse = tone === "inverse";

  return (
    <Link
      href="/"
      aria-label="Crestmont University home"
      className={cn(
        "group inline-flex items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
        className,
      )}
    >
      <span
        className={cn(
          "relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5 lg:size-11",
          inverse
            ? "bg-primary-foreground text-primary"
            : "bg-primary text-primary-foreground",
        )}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-transparent"
        />
        <GraduationCap
          className="relative size-5 lg:size-6"
          strokeWidth={1.75}
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-lg font-semibold tracking-tight lg:text-xl",
            inverse ? "text-primary-foreground" : "text-foreground",
          )}
        >
          Crestmont
        </span>
        <span
          className={cn(
            "mt-1 text-[0.6rem] font-medium uppercase tracking-[0.28em]",
            inverse ? "text-primary-foreground/65" : "text-muted-foreground",
          )}
        >
          University
        </span>
      </span>
    </Link>
  );
}
