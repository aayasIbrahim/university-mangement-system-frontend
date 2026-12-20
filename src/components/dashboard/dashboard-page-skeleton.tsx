import { Skeleton } from "@/components/ui/skeleton";

const cardCount = 4;
const rowCount = 5;

export function DashboardPageSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading workspace page"
      className="mx-auto max-w-6xl space-y-6"
    >
      <div className="space-y-2.5">
        <Skeleton className="h-3 w-32" />
        <Skeleton className="h-8 w-64 max-w-full" />
        <Skeleton className="h-4 w-full max-w-xl" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: cardCount }, (_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="mt-3 h-7 w-20" />
            <Skeleton className="mt-3 h-3 w-full" />
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-9 w-24 rounded-xl" />
        </div>
        <div className="space-y-4 p-5">
          {Array.from({ length: rowCount }, (_, rowIndex) => (
            <div key={rowIndex} className="grid grid-cols-4 gap-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/2 justify-self-end" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
