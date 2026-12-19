import type { AdminAnalyticsTimeSeries } from "@/types";

type AnalyticsSeriesKey = keyof Omit<AdminAnalyticsTimeSeries, "date">;

const formatNumber = (value: number) =>
  Number(value).toLocaleString(undefined, { maximumFractionDigits: 2 });

export interface AnalyticsSeries {
  key: AnalyticsSeriesKey;
  label: string;
  color: string;
}

export default function AnalyticsTrendChart({
  title,
  data,
  series,
}: {
  title: string;
  data: AdminAnalyticsTimeSeries[];
  series: readonly AnalyticsSeries[];
}) {
  const width = 720;
  const height = 260;
  const margin = { top: 16, right: 12, bottom: 34, left: 42 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;
  const maxValue = Math.max(
    1,
    ...data.flatMap((bucket) => series.map(({ key }) => bucket[key])),
  );
  const x = (index: number) =>
    margin.left +
    (data.length < 2 ? plotWidth / 2 : (index / (data.length - 1)) * plotWidth);
  const y = (value: number) =>
    margin.top + plotHeight - (value / maxValue) * plotHeight;
  const labelIndexes = Array.from(
    new Set(
      Array.from({ length: Math.min(5, data.length) }, (_, index) =>
        data.length < 2
          ? 0
          : Math.round(
              (index * (data.length - 1)) / (Math.min(5, data.length) - 1),
            ),
      ),
    ),
  );

  return (
    <section className="min-w-0 rounded-xl border border-slate-100 p-4">
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
        {series.map((item) => (
          <span
            key={item.key}
            className="inline-flex items-center gap-2 text-xs text-slate-600"
          >
            <span
              aria-hidden="true"
              className="size-2.5 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            {item.label}
          </span>
        ))}
      </div>
      <div className="mt-3 overflow-x-auto">
        <svg
          aria-label={`${title} trends`}
          className="h-auto min-w-[560px] w-full"
          role="img"
          viewBox={`0 0 ${width} ${height}`}
        >
          {[0, 1, 2, 3, 4].map((step) => {
            const value = (maxValue * (4 - step)) / 4;
            const lineY = y(value);
            return (
              <g key={step}>
                <line
                  x1={margin.left}
                  x2={width - margin.right}
                  y1={lineY}
                  y2={lineY}
                  stroke="#e2e8f0"
                  strokeDasharray="3 4"
                />
                <text
                  x={margin.left - 8}
                  y={lineY + 4}
                  fill="#64748b"
                  fontSize="10"
                  textAnchor="end"
                >
                  {formatNumber(value)}
                </text>
              </g>
            );
          })}
          {series.map((item) => (
            <polyline
              key={item.key}
              fill="none"
              stroke={item.color}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              points={data
                .map((bucket, index) => `${x(index)},${y(bucket[item.key])}`)
                .join(" ")}
            />
          ))}
          {labelIndexes.map((index) => (
            <text
              key={data[index]?.date}
              x={x(index)}
              y={height - 8}
              fill="#64748b"
              fontSize="10"
              textAnchor="middle"
            >
              {data[index]?.date.length === 7
                ? data[index]?.date
                : data[index]?.date.slice(5)}
            </text>
          ))}
        </svg>
      </div>
    </section>
  );
}
