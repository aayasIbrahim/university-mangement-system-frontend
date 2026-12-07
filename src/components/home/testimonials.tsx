import { Quote, Star } from "lucide-react";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";

const testimonials = [
  {
    quote:
      "Crestmont gave me the confidence—and the network—to launch a climate startup before graduation. My professors treated my idea like it mattered.",
    name: "Amara Okafor",
    program: "B.S. Environmental Science, Class of 2026",
    initials: "AO",
  },
  {
    quote:
      "My professors knew my name in week one. By senior year, we were co-authoring research together. That kind of access changes what you believe is possible.",
    name: "Daniel Reyes",
    program: "B.A. Economics, Class of 2025",
    initials: "DR",
  },
  {
    quote:
      "The global exchange program changed how I see my work, and the world. I left Crestmont with friends on four continents and a much bigger question list.",
    name: "Mei-Lin Chen",
    program: "M.A. Global Affairs, Class of 2026",
    initials: "MC",
  },
];

export function Testimonials() {
  return (
    <section className="border-y border-border/60 bg-muted/30 py-20 lg:py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Student voices"
          title="Built on real experiences."
          description="Ask our students what sets Crestmont apart, and you'll hear the same things: people who believe in them, and room to pursue what matters."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex flex-col rounded-2xl border border-border/70 bg-card p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <Quote className="size-6 text-primary/25" aria-hidden="true" />
                <div
                  className="flex gap-0.5"
                  role="img"
                  aria-label="Rated 5 out of 5"
                >
                  {["one", "two", "three", "four", "five"].map((star) => (
                    <Star
                      key={star}
                      className="size-3.5 fill-gold text-gold"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-foreground/90">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-border/70 pt-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {testimonial.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {testimonial.program}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
