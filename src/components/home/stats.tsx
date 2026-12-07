import { Container } from "@/components/site/container";

const stats = [
  { value: "24k+", label: "Students from 62 countries" },
  { value: "180+", label: "Undergraduate and graduate programs" },
  { value: "96%", label: "Employed or in graduate school within 6 months" },
  { value: "#12", label: "Best value university in the region" },
];

export function Stats() {
  return (
    <section
      aria-label="Crestmont University at a glance"
      className="border-b border-border/60 bg-muted/30"
    >
      <Container>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-border/70">
          {stats.map((stat) => (
            <div
              key={stat.value}
              className="flex flex-col-reverse gap-2 lg:px-8 lg:first:pl-0 lg:last:pr-0"
            >
              <dt className="text-sm leading-snug text-muted-foreground">
                {stat.label}
              </dt>
              <dd className="font-heading text-4xl font-semibold tracking-tight text-foreground">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
