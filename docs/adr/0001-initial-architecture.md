# ADR 0001: Initial SRAMS Architecture

## Status

Accepted

## Context

SRAMS handles student records, grades, financial assessments, payment posting, ledgers, and parent/student visibility. The system requires data integrity, strict RBAC, and auditability from the start.

## Decision

Use a single Next.js modular monolith with TypeScript, SQLite, Drizzle ORM, Zod, Tailwind CSS, React Hook Form, TanStack Table, Vitest, and Playwright.

Business workflows will live in server actions and domain services. Route files stay thin. Reusable components must not access the database directly. RBAC must be enforced in routes, write actions, and data access.

## Consequences

- MVP delivery stays simple enough for a small-to-mid private school deployment.
- SQLite keeps early deployment and backup procedures straightforward.
- Workflow correctness and auditability must be solved before dashboards are expanded.
- Any major stack or architecture change requires a new ADR.
