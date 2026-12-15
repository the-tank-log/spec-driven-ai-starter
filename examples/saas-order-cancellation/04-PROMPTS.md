# Copy-Paste Prompts for Spec-Driven Sessions

Drop these prompts directly into Cursor, Claude Code, Codex, or Antigravity when working with this starter template.

---

## Prompt 1 — Start a New Feature From Spec (No Guessing)

```text
Read AGENT_GUARDRAILS.md, docs/HANDOFF.md, and docs/specs/FEATURE_SPEC.md first.

Before writing any code:
1. Summarize the schema delta, API contract, and numbered business rules you are implementing.
2. Flag any missing or ambiguous business rule as a PENDING DECISION block (Option A / Option B) and stop if any business rule is unresolved.
3. Implement ONLY the next atomic step from docs/HANDOFF.md without refactoring unrelated files.
```

---

## Prompt 2 — End-of-Session Handoff (Prevent Context Drift)

```text
We are ending this session. Do NOT start new feature work.

Update docs/HANDOFF.md with:
1. Exact completed items + the real verification commands and pass/fail outputs run in this session.
2. Any open PENDING DECISION items or blockers.
3. Exact list of modified files.
4. The single next atomic step for the next fresh session.
```

---

## Prompt 3 — Honest Playwright Acceptance Audit (No Fake Tests)

```text
Write a Playwright acceptance test for docs/specs/FEATURE_SPEC.md following Rule 3 of AGENT_GUARDRAILS.md.

Hard constraints:
- Do NOT mock the backend API endpoint under test.
- Assert the real HTTP status code and JSON payload on the happy path.
- Reload the browser (`await page.reload()`) and assert the persisted record is still rendered.
- Add at least one negative validation test (400/409) and one cross-user/unauthorized IDOR API probe asserting 401/403/404.
- Run the test against the live local server and paste the exact command output.
```
