import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "default" | "inverse";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "default",
  className,
}: SectionHeadingProps) {
  const inverse = tone === "inverse";
  const centered = align === "center";

  return (
    <div
      className={cn("max-w-2xl", centered && "mx-auto text-center", className)}
    >
      {eyebrow ? (
        <p
          className={cn(
            "flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]",
            centered && "justify-center",
            inverse ? "text-primary-foreground/75" : "text-primary",
          )}
        >
          <span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "mt-3 font-heading text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl",
          inverse ? "text-primary-foreground" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            inverse ? "text-primary-foreground/75" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
