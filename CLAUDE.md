# Claude Code Project Instructions

Always follow `AGENT_GUARDRAILS.md` in this repository.

## Mandatory Session Start
1. Read `AGENT_GUARDRAILS.md`.
2. Read `docs/HANDOFF.md` for current state and pending decisions.
3. Read the active spec under `docs/specs/` before proposing or making code changes.

## Hard Stops
- Do not invent missing business rules (pricing, RBAC, state locks, retention). Output a `PENDING DECISION` block and wait for confirmation.
- Do not write fake or mocked-out E2E tests. Verify real behavior and report exact test commands and outputs.

## Session End
Update `docs/HANDOFF.md` with completed items, modified files, verification evidence, and the next atomic step.
