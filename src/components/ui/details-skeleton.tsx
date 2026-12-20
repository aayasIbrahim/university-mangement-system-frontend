import { Skeleton } from "./skeleton";

interface DetailsSkeletonProps {
  label?: string;
  rows?: number;
  className?: string;
}

export function DetailsSkeleton({
  label = "Loading details",
  rows = 4,
  className = "space-y-4",
}: DetailsSkeletonProps) {
  return (
    <div aria-busy="true" aria-label={label} className={className}>
      <div className="grid gap-3 sm:grid-cols-2">
        {Array.from({ length: rows }, (_, index) => (
          <div key={index} className="rounded-lg bg-slate-50 p-3">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="mt-2 h-4 w-3/4" />
          </div>
        ))}
      </div>
    </div>
  );
}
