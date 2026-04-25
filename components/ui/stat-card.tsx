type StatCardProps = {
  label: string;
  value: string;
  detail: string;
};

export function StatCard({ label, value, detail }: StatCardProps) {
  return (
    <article className="rounded-3xl border border-border bg-panel p-5 shadow-lg shadow-primary/5">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground/50">
        {label}
      </p>
      <p className="mt-3 text-3xl font-bold text-primary">{value}</p>
      <p className="mt-2 text-sm text-foreground/66">{detail}</p>
    </article>
  );
}
