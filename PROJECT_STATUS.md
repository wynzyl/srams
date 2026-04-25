# PROJECT_STATUS.md

## Current Phase

Initial project foundation.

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

## Missing Foundations

- Real server-side session creation, validation, renewal, and revocation.
- Password hashing and credential verification.
- Database migrations generated and applied.
- Seed data for roles, school years, grade levels, and first admin user.
- Full route guards for each role route group.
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

## Next Recommended Build Step

Implement authentication and session foundations before building operational dashboards or workflow screens.
