import { cn } from "@/lib/utils/cn";

const statusClassNames: Record<string, string> = {
  foundation: "border-accent/25 bg-accent-soft text-accent",
  active: "border-accent/25 bg-accent-soft text-accent",
  pending: "border-warning/25 bg-warning/10 text-warning",
  blocked: "border-primary/25 bg-primary/10 text-primary",
};

type StatusBadgeProps = {
  status: string;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em]",
        statusClassNames[status] ?? "border-border bg-panel-muted text-foreground/70",
      )}
    >
      {status}
    </span>
  );
}
