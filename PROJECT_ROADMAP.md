# PROJECT_ROADMAP.md

## Phase 0 - Foundation

Status: in progress

- Bootstrap Next.js, TypeScript, Tailwind, Drizzle, Vitest, and Playwright.
- Establish folder boundaries.
- Add RBAC primitives.
- Add baseline schema and validators.
- Add project tracking documentation.

## Phase 1 - Auth, Session, And RBAC Enforcement

Status: in progress

- Implement credential login. (done)
- Hash passwords with a modern password hashing approach. (done)
- Create secure, httpOnly server-side session cookies. (done)
- Add session renewal and logout. (done)
- Enforce route guards by role. (done)
- Add action-level permission helpers. (done)
- Add audit events for login, logout, failed login bursts, and role changes. (partial: auth events done)
- Add unit and security tests for permission behavior. (in progress)
- Add first admin seed path. (done)

## Phase 2 - Student Registration And Enrollment

Status: not started

- Create registrar-facing registration workflow.
- Add duplicate student detection.
- Add registration approve/reject actions.
- Create enrollment workflow with one enrollment per student per school year.
- Add integration tests for registration approval and enrollment creation.

## Phase 3 - Assessment, Ledger, And Payment Posting

Status: not started

- Define fee setup and assessment generation.
- Add ledger calculations.
- Implement cashier payment posting and voiding.
- Support partial payments and allocations.
- Add audit logs for all financial writes.
- Add integration tests for payment posting and balance updates.

## Phase 4 - Grades

Status: not started

- Define teacher assignments.
- Implement teacher-scoped grade encoding.
- Add submit and lock states.
- Add student and parent grade viewing.
- Add tests for grade scope, validation, submission, and locking.

## Phase 5 - Reports And Integrations

Status: not started

- Add finance reports.
- Add academic reports.
- Add Gmail invoice/reminder sending.
- Add export restrictions and audit events.
- Add health checks for critical integrations.

## Phase 6 - Hardening And Deployment

Status: not started

- Add production CSP.
- Finalize rate limiting.
- Add backup and retention procedure.
- Add deployment documentation.
- Complete e2e coverage for login, role redirects, cashier flow, teacher grade flow, and student/parent viewing.
