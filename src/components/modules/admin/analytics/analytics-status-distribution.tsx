import type { AdminAnalyticsDistribution } from "@/types";

const formatNumber = (value: number) =>
  Number(value).toLocaleString(undefined, { maximumFractionDigits: 2 });

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function normalizeDistributionItem(
  item: unknown,
): { label: string; count: number } | null {
  if (!isRecord(item)) {
    return null;
  }

  const label = [item.status, item.label, item.name].find(
    (value): value is string => typeof value === "string",
  );
  const countValue = [item.count, item.value, item.total].find(
    (value): value is number => typeof value === "number",
  );
  const nestedCount = isRecord(item._count) ? item._count._all : undefined;
  const count = countValue ?? nestedCount;

  if (
    typeof label !== "string" ||
    typeof count !== "number" ||
    !Number.isFinite(count) ||
    count < 0
  ) {
    return null;
  }

  return { label, count };
}

export default function AnalyticsStatusDistribution({
  title,
  items,
}: {
  title: string;
  items: AdminAnalyticsDistribution[];
}) {
  const normalizedItems = items.map(normalizeDistributionItem);
  const hasInvalidItems = normalizedItems.some((item) => item === null);
  const validItems = normalizedItems.filter(
    (item): item is { label: string; count: number } => item !== null,
  );
  const maxCount = Math.max(1, ...validItems.map((item) => item.count));

  return (
    <section className="rounded-xl border border-slate-100 p-4">
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      {hasInvalidItems ? (
        <p role="alert" className="mt-3 text-sm text-red-700">
          Analytics status data has an unexpected format.
        </p>
      ) : items.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">No records found.</p>
      ) : (
        <ul className="mt-3 space-y-3">
          {validItems.map(({ label, count }) => (
            <li key={label}>
              <div className="mb-1 flex justify-between gap-3 text-xs">
                <span className="truncate text-slate-600">
                  {label.replaceAll("_", " ")}
                </span>
                <span className="font-semibold tabular-nums text-slate-900">
                  {formatNumber(count)}
                </span>
              </div>
              <div
                aria-label={`${label.replaceAll("_", " ")}: ${count}`}
                className="h-2 overflow-hidden rounded-full bg-slate-100"
                role="img"
              >
                <div
                  className="h-full rounded-full bg-[#176b5b]"
                  style={{ width: `${(count / maxCount) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
