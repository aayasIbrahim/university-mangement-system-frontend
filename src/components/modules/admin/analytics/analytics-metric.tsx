const formatNumber = (value: number) =>
  Number(value).toLocaleString(undefined, { maximumFractionDigits: 2 });

export default function AnalyticsMetric({
  label,
  value,
  decimal = false,
}: {
  label: string;
  value: number;
  decimal?: boolean;
}) {
  const formattedValue = decimal
    ? new Intl.NumberFormat(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value)
    : formatNumber(value);

  return (
    <article className="rounded-xl bg-slate-50 p-4">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className="mt-2 text-xl font-bold tracking-tight text-slate-950">
        {formattedValue}
      </p>
    </article>
  );
}
