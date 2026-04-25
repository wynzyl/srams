import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-10">
      <section className="w-full max-w-md rounded-3xl border border-border bg-panel p-8 shadow-xl shadow-primary/5">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
          SRAMS Access
        </p>
        <h1 className="mt-4 text-3xl font-bold">Sign in foundation</h1>
        <p className="mt-3 text-sm leading-6 text-foreground/70">
          Authentication wiring will be implemented after the session model,
          user schema, and RBAC guard flows are finalized.
        </p>
        <div className="mt-8 rounded-2xl border border-border bg-panel-muted/70 p-4 text-sm text-foreground/75">
          This placeholder keeps routing explicit without pretending login is
          production-ready.
        </div>
        <Link
          href="/"
          className="mt-6 inline-flex text-sm font-semibold text-primary hover:text-primary-strong"
        >
          Back to overview
        </Link>
      </section>
    </main>
  );
}
