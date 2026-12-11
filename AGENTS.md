# Agent Instructions

Before planning or editing any file in this repository:

1. Read `AGENT_GUARDRAILS.md` and follow all 5 gates without exception.
2. Read `docs/HANDOFF.md` to load current session state and open blockers.
3. Read the relevant specification in `docs/specs/` before writing code.
4. If a business rule is missing or conflicts with the spec, stop and output a `PENDING DECISION` block instead of guessing.
5. Before finishing your session, update `docs/HANDOFF.md` with verified results and the next atomic step.
