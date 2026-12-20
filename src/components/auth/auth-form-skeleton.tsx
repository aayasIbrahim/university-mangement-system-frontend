import { Skeleton } from "@/components/ui/skeleton";

export function AuthFormSkeleton({ fields = 3 }: { fields?: number }) {
  return (
    <section
      aria-busy="true"
      aria-label="Loading form"
      className="mx-auto w-full max-w-md rounded-3xl border border-[#dce5df] bg-white p-6 shadow-xl shadow-[#153b2f]/[0.08] sm:p-9"
    >
      <div className="flex flex-col items-center">
        <Skeleton className="size-12 rounded-2xl bg-[#eaf4ef]" />
        <Skeleton className="mt-5 h-8 w-44" />
        <Skeleton className="mt-3 h-4 w-64 max-w-full" />
      </div>

      <div className="mt-8 space-y-5">
        {Array.from({ length: fields }, (_, index) => (
          <div key={index} className="space-y-2">
            <Skeleton className="h-3.5 w-20" />
            <Skeleton className="h-11 w-full rounded-xl" />
          </div>
        ))}
        <Skeleton className="h-11 w-full rounded-xl bg-[#eaf4ef]" />
      </div>
    </section>
  );
}
