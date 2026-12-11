# Engineering Guardrails

These rules apply to every coding session in this repository.

---

## 1. Source of Truth Gate

- Before editing any route, service, UI flow, or database migration, read `/docs/specs/` and the current database schema.
- If the requested change contradicts the written spec, schema, or API contract, stop and report the mismatch before writing code.
- Update the spec first when requirements intentionally change.

---

## 2. Business Logic Stop Gate

- You own implementation details (types, helper structure, query optimization, component layout).
- You do **not** invent business rules (pricing, permissions, cancellation policies, retention windows, state transitions).
- When a business rule is missing or ambiguous, stop and output:

```markdown
### PENDING DECISION
- **Topic:** <short title>
- **What is ambiguous:** <exact missing rule or conflict>
- **Option A:** <default/recommended behavior + tradeoff>
- **Option B:** <alternative behavior + tradeoff>
- **Blocked files:** <paths waiting on this decision>
```

Do not guess and silently ship unapproved business logic.

---

## 3. Honest Verification Gate (No Fake Tests)

- Never write tests that bypass the real failure mode (for example: `expect(true).toBe(true)`, catching and swallowing errors, or mocking the exact API endpoint the test claims to verify).
- Every user-facing feature must have at least one verification check covering:
  1. Happy path with persisted state verified after reload or fresh read.
  2. One negative/error path (validation failure, 403/404 authorization check, or duplicate submission).
- Report exact commands run and actual pass/fail output. If a test could not run, state it explicitly.

---

## 4. Scope & Diff Discipline

- Only modify files required for the active feature or bug fix.
- Do not refactor unrelated modules, reformat untouched files, or silently upgrade dependencies in the same diff.
- Keep migrations backward-compatible where possible and never delete production data columns without an explicit migration plan.

---

## 5. Session Handoff Requirement

Before ending a session or switching tasks, update `/docs/HANDOFF.md` with:
- Exact completed work and verification evidence.
- Any open `PENDING DECISION` items.
- The single next atomic step for the incoming session.
