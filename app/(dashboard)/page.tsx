import { requirePermission } from "@/lib/auth/guards";

export default async function DashboardPage() {
  await requirePermission("dashboard:view");

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-8 lg:px-10">
      <section className="rounded-3xl border border-border bg-panel p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
          Protected Area
        </p>
        <h1 className="mt-4 text-3xl font-bold">Dashboard Shell</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-foreground/70">
          This route is intentionally thin and calls the server-side guard
          before rendering. Domain dashboards should be added after role-scoped
          queries and workflow services exist.
        </p>
      </section>
    </main>
  );
}
