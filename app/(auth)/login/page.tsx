import Link from "next/link";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-10">
      <section className="w-full max-w-md rounded-3xl border border-border bg-panel p-8 shadow-xl shadow-primary/5">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
          SRAMS Access
        </p>
        <h1 className="mt-4 text-3xl font-bold">Sign in to SRAMS</h1>
        <p className="mt-3 text-sm leading-6 text-foreground/70">
          Use your school-issued account to access role-scoped registration,
          finance, cashier, teacher, or portal workflows.
        </p>
        <LoginForm />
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
