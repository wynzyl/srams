# PROJECT_STATUS.md

## Current Phase

Phase 1 auth, session, and RBAC enforcement foundations.

## Repository Understanding

SRAMS is a modular monolith Next.js application for private K-12 school operations. It must handle registration, enrollment, student records, assessment, payment posting, ledgers, grades, reports, audit logs, and RBAC.

## Current Architecture Summary

- Next.js App Router project shell created.
- TypeScript strict mode configured.
- Tailwind CSS configured through PostCSS.
- Drizzle ORM configured for SQLite.
- Vitest and Playwright configuration added.
- Required architecture folders created.
- RBAC permission constants and guard scaffolding added.
- Zod validators added for registration, payment, grade, and environment variables.
- Structured logger and security headers added.
- Baseline Drizzle schema added for core SRAMS entities.
- Docker development workflow added with hot reload and named SQLite volume.
- Credential login, password hashing, persistent sessions, logout, renewal, and route guards added.
- First admin user can be seeded through an idempotent database seed command.
- Target SQLite database migration has been applied locally and `admin@srams.local` is active.

## Missing Foundations

- Seed data for school years and grade levels.
- Database migrations generated and applied.
- Domain write actions for registration, enrollment, assessment, payment posting, invoice sending, and grade submission.
- Integration tests and e2e tests for protected workflows.
- Gmail integration implementation.

## Completed This Phase

- Initial app shell.
- Thin route placeholders.
- Reusable starter UI primitives.
- RBAC permission matrix.
- Env validation scaffold.
- SQLite Drizzle schema baseline.
- Unit tests for RBAC, validation, and grade calculation.
- Project roadmap and status docs.
- Development Dockerfile, compose setup, Docker ignore rules, and Docker usage docs.
- Phase 1 auth schema migration for persistent sessions and login attempts.
- Scrypt password hashing and credential verification.
- Opaque httpOnly session cookie with server-side session validation and renewal.
- Login/logout server actions with audit persistence for login, logout, and failed login bursts.
- Next.js proxy route guards for protected role paths.
- Server guard helpers for route and action-level authorization.
- Idempotent first admin seed command using `FIRST_ADMIN_EMAIL` and `FIRST_ADMIN_PASSWORD`.
- Local target database migrated and first admin user seeded.

## Next Recommended Build Step

Add school year and grade level seed data, then expand protected role-specific routes only after their domain queries and workflows exist.
