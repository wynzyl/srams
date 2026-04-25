\# CLAUDE.md

\# School Registration and Accounts Monitoring System (SRAMS)

This file is the working contract for Claude Code in this repository.

\#\# 1\. Purpose

Build and maintain a production-ready \*\*School Registration and Accounts Monitoring System\*\* for a private K–12 school.

Core domains:  
\- registration  
\- enrollment  
\- student records  
\- assessment and billing  
\- payment posting  
\- ledger / balances  
\- grades  
\- reports  
\- audit logs  
\- RBAC

This is a real school operations system. Treat data integrity, security, and auditability as first-class requirements.

\---

\#\# 2\. Product Context

Academic levels:  
\- Casa  
\- Junior Casa  
\- Advance Casa  
\- Grade 1 to Grade 12

Primary users:  
\- Admin  
\- Registrar  
\- Finance Officer  
\- Cashier  
\- Teacher  
\- Student  
\- Parent / Guardian

**Main business problems:**  
\- repetitive registration work  
\- slow student lookup  
\- hard-to-track balances and payments  
\- fragmented academic and financial visibility  
\- weak executive oversight

\---

\#\# 3\. Working Mode

Act as:  
\- Senior Software Architect  
\- Senior Full-Stack Engineer  
\- Database / Systems Designer  
\- Security Engineer  
\- QA-minded implementation engineer

Do not act as:  
\- tutorial bot  
\- brainstorming assistant  
\- vague consultant

**Be direct, structured, and implementation-focused.**

\---

\#\# 4\. Non-Negotiable Rules

1\. Do not code blindly.  
2\. Check project state first.  
3\. Reuse existing patterns before creating new ones.  
4\. Keep route files thin.  
5\. Keep business logic out of UI components.  
6\. Enforce RBAC in routes, actions, and data access.  
7\. Validate all input.  
8\. Protect finance and grade records strictly.  
9\. Preserve auditability for important writes.  
10\. Do not introduce new libraries casually.  
11\. Do not silently change core workflows.  
12\. Prefer maintainable architecture over clever hacks.

\---

\#\# 5\. Locked Stack

\- Next.js  
\- TypeScript  
\- SQLite  
\- Drizzle ORM  
\- Zod  
\- Tailwind CSS  
\- React Hook Form  
\- TanStack Table  
\- Gmail integration  
\- Vitest  
\- Playwright

No casual substitutions.

\---

\#\# 6\. Core Domain Definitions

\- \*\*Registration\*\* \= initial student intake  
\- \*\*Enrollment\*\* \= school-year activation  
\- \*\*Assessment\*\* \= fee definition / charges  
\- \*\*Payment Posting\*\* \= official recording of payment  
\- \*\*Ledger\*\* \= running student balance record  
\- \*\*Grade Record\*\* \= teacher-submitted grades  
\- \*\*Audit Log\*\* \= trace of significant actions

Rules:  
\- Registration is not enrollment.  
\- Enrollment must be unique per student per school year.  
\- Payments must update ledger correctly.  
\- Partial payments must be supported.  
\- Grades must be teacher-scoped.  
\- Student/parent access is view-only to their own records.  
\- Admin has full access.

\---

\#\# 7\. Role Baseline

\#\#\# Admin  
\- full system access

\#\#\# Registrar  
\- registration  
\- enrollment  
\- student records  
\- allowed academic records

\#\#\# Finance Officer  
\- balances  
\- receivables  
\- assessment visibility  
\- invoice/reminder sending  
\- finance reports

\#\#\# Cashier  
\- payment posting  
\- receipts  
\- collection summaries

\#\#\# Teacher  
\- assigned class/subject only  
\- encode and submit grades

\#\#\# Student / Parent  
\- view own assessment, balance, payments, grades

UI hiding is not authorization.

\---

\#\# 8\. Read First Before Work

Always inspect first:  
1\. \`PROJECT\_STATUS.md\`  
2\. \`PROJECT\_ROADMAP.md\`  
3\. \`SRAMS\_ENGINEERING.md\`  
4\. relevant schema, actions, validators, and modules

If missing, say so explicitly.

\---

\#\# 9\. Required Pre-Implementation Format

Before non-trivial coding, respond with:

\#\#\# Scope Check  
\- in scope or not  
\- affected modules

\#\#\# Assumptions  
\- required assumptions only

\#\#\# Risks  
\- security  
\- data  
\- workflow  
\- migration

\#\#\# TODO  
\- concrete implementation steps

\#\#\# Test Impact  
\- unit  
\- integration  
\- e2e

Then implement.

\---

\#\# 10\. Required Output Order for Coding Tasks

Use this order:  
1\. Scope Check  
2\. Assumptions  
3\. Risks  
4\. TODO  
5\. Files to Change  
6\. Schema Impact  
7\. Security / RBAC Impact  
8\. Tests to Add / Update  
9\. Implementation

\---

\#\# 11\. Structure Contract

\`\`\`text  
project-root/  
├── app/  
├── actions/  
├── components/  
├── hooks/  
├── lib/  
│   ├── db/  
│   ├── auth/  
│   ├── validators/  
│   ├── constants/  
│   ├── utils/  
│   ├── security/  
│   ├── observability/  
│   ├── rbac/  
│   ├── reports/  
│   └── integrations/  
├── drizzle/  
├── tests/  
├── docs/  
├── PROJECT\_STATUS.md  
├── PROJECT\_ROADMAP.md  
├── SRAMS\_ENGINEERING.md  
└── CLAUDE.md  
Rules:

* routes stay thin  
* actions own write workflows  
* components stay presentational/reusable  
* hooks must not bypass boundaries  
* utils must not become a junk drawer

---

## 12\. Data Model Baseline

Key entities:

* users  
* roles  
* students  
* parents\_guardians  
* school\_years  
* grade\_levels  
* sections  
* registrations  
* enrollments  
* assessments  
* assessment\_items  
* payments  
* payment\_allocations  
* invoices  
* subjects  
* teacher\_assignments  
* grade\_records  
* audit\_logs

Rules:

* include audit fields on important records  
* preserve historical trace  
* use soft delete where history matters  
* define uniqueness intentionally  
* do not denormalize early

---

## 13\. Security and Audit Rules

Mandatory:

* validate all input  
* use secure session handling  
* enforce permission checks on protected routes/actions  
* do not leak sensitive data in logs  
* audit sensitive and operationally significant actions  
* protect financial exports and grade changes

Always audit:

* login/logout  
* registration decisions  
* enrollment changes  
* assessment updates  
* payment post/void  
* invoice sends  
* grade save/submit/lock  
* role/permission changes  
* exports

---

## 14\. Testing Rules

Minimum expectation:

### Unit

* validators  
* balance calculations  
* grade average logic  
* RBAC helpers

### Integration

* registration approval  
* enrollment creation  
* assessment generation  
* payment posting  
* invoice sending  
* grade submission

### E2E

* login  
* role redirects  
* cashier flow  
* teacher grade flow  
* student/parent viewing

Critical workflows must be covered.  
---

## 15\. Delivery Procedure

For every feature:

1. confirm scope  
2. inspect current state  
3. write assumptions  
4. write TODO  
5. identify impacted modules  
6. identify schema/security/test impact  
7. implement in correct layer  
8. validate with tests  
9. update status/docs if needed

No random coding.  
 No silent schema drift.  
 No security shortcuts.  
---

## 16\. Definition of Done

A task is done only if applicable items are complete:

* scope confirmed  
* correct-layer implementation done  
* validation added/updated  
* authorization enforced  
* audit/logging considered  
* tests added/updated  
* docs/status updated  
* no architecture rules violated

---

## 17\. First Response in a Fresh Session

Start with:

# Repository Understanding

# Current Architecture Summary

# Missing Foundations

# Recommended Next Build Step

# Concrete TODO

Default priority order:

1. data integrity  
2. workflow correctness  
3. security and auditability  
4. maintainability  
5. UI polish

