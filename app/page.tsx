import Link from "next/link";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { APP_NAME } from "@/lib/constants/app";

const foundationItems = [
  "Registration and enrollment are separate workflows",
  "Finance records require audit-ready posting",
  "RBAC is enforced beyond the user interface",
  "Grade records are teacher-scoped and protected",
];

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-10 px-6 py-8 lg:px-10">
      <header className="flex flex-col gap-6 rounded-3xl border border-border bg-panel/90 p-8 shadow-xl shadow-primary/5 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">
            Private K-12 Operations
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground lg:text-6xl">
            {APP_NAME}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-foreground/72">
            A modular school operations platform for registration, enrollment,
            assessment, payment posting, ledgers, grades, reports, and audit
            logs.
          </p>
        </div>
        <Link
          href="/login"
          className="inline-flex items-center justify-center rounded-2xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary-strong"
        >
          Staff Login
        </Link>
      </header>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Core Roles" value="7" detail="Admin to parent portal" />
        <StatCard label="Protected Workflows" value="5" detail="Registration through grades" />
        <StatCard label="Audit Baseline" value="On" detail="Sensitive writes are traceable" />
        <StatCard label="Data Store" value="SQLite" detail="Drizzle schema foundation" />
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-border bg-panel p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">Initial Build Scope</h2>
            <StatusBadge status="foundation" />
          </div>
          <div className="grid gap-3">
            {foundationItems.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-border bg-panel-muted/60 p-4 text-sm text-foreground/78"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-primary p-6 text-white">
          <h2 className="text-xl font-semibold">Engineering Contract</h2>
          <p className="mt-4 text-sm leading-6 text-white/80">
            Route files stay thin, write workflows live in actions, validation
            uses shared Zod schemas, and protected operations must pass session,
            permission, and audit checks.
          </p>
        </div>
      </section>
    </main>
  );
}
