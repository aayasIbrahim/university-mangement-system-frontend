import { Skeleton } from "@/components/ui/skeleton";
import { Container } from "./container";

const cardCount = 6;

export function PageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading page">
      <section className="border-b border-border/60 bg-muted/20">
        <Container className="py-12 sm:py-16 lg:py-20">
          <div className="flex items-center gap-2">
            <Skeleton className="h-3 w-12" />
            <Skeleton className="size-3 rounded-full" />
            <Skeleton className="h-3 w-20" />
          </div>
          <Skeleton className="mt-8 h-3 w-36" />
          <Skeleton className="mt-4 h-11 w-full max-w-xl sm:h-14" />
          <Skeleton className="mt-3 h-11 w-full max-w-md sm:h-14" />
          <Skeleton className="mt-6 h-4 w-full max-w-2xl" />
          <Skeleton className="mt-2.5 h-4 w-full max-w-lg" />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Skeleton className="h-11 w-full rounded-lg sm:w-40" />
            <Skeleton className="h-11 w-full rounded-lg sm:w-36" />
          </div>
        </Container>
      </section>

      <section className="py-14 lg:py-20">
        <Container className="space-y-10">
          <div className="space-y-3">
            <Skeleton className="h-3 w-28" />
            <Skeleton className="h-8 w-72 max-w-full" />
            <Skeleton className="h-4 w-full max-w-xl" />
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: cardCount }, (_, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <Skeleton className="size-11 rounded-xl" />
                <Skeleton className="mt-5 h-5 w-2/3" />
                <Skeleton className="mt-3 h-4 w-full" />
                <Skeleton className="mt-2 h-4 w-5/6" />
                <Skeleton className="mt-2 h-4 w-1/2" />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
