import { logoutAction } from "@/actions/auth.actions";
import { requirePermission } from "@/lib/auth/guards";

export default async function DashboardPage() {
  const session = await requirePermission("dashboard:view");

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-8 lg:px-10">
      <section className="rounded-3xl border border-border bg-panel p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
              Protected Area
            </p>
            <h1 className="mt-4 text-3xl font-bold">Dashboard Shell</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-foreground/70">
              Authenticated as {session.role}. Operational dashboards should be
              added only after role-scoped queries and workflow services exist.
            </p>
          </div>

          <form action={logoutAction}>
            <button
              type="submit"
              className="rounded-2xl border border-border px-5 py-3 text-sm font-semibold text-primary transition hover:border-primary hover:bg-primary/5"
            >
              Sign out
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
