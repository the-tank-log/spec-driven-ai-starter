# Pre-Ship Architecture & Security Checklist

Run through this checklist before merging a feature branch or deploying to production.

## 1. Spec & Contract Alignment
- [ ] Implementation matches `docs/specs/` (schema, endpoints, status codes, business rules).
- [ ] No unresolved `PENDING DECISION` items remain in `docs/HANDOFF.md` or PR comments.
- [ ] All out-of-scope edits and debug logs have been removed from the diff.

## 2. Database & Migrations
- [ ] Migrations run cleanly on a fresh database and against existing staging data.
- [ ] Foreign keys, unique constraints, and indexes exist for all lookup and ownership columns.
- [ ] Destructive schema changes (column drops/renames) follow an expand-and-contract rollout.

## 3. Backend Security (RBAC & IDOR)
- [ ] Every mutating and private read endpoint enforces authentication on the server (never UI-only).
- [ ] Object-level authorization verifies `owner_id` / `tenant_id` on every single-record lookup (`GET`, `PATCH`, `DELETE`), preventing IDOR.
- [ ] List, search, and bulk endpoints (`deleteMany`, batch updates taking an array of IDs) enforce per-record ownership filters in the query.
- [ ] `PATCH` / `PUT` handlers strip or reject client-supplied `owner_id` / `workspace_id` / `role` fields to prevent mass-assignment ownership takeover.
- [ ] Sensitive secrets, tokens, and raw internal stack traces are never exposed in API responses or client bundles.

## 4. Reliability & Side Effects
- [ ] Write endpoints handling payments, webhooks, or external side effects are idempotent.
- [ ] Multi-step DB + external event writes use a transactional boundary or Transactional Outbox pattern.

## 5. Honest Verification
- [ ] Build, typecheck, and lint pass with zero errors.
- [ ] Acceptance tests verify real HTTP responses, database persistence after reload, and at least one negative/unauthorized path.
