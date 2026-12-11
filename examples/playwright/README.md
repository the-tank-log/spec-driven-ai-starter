# Playwright Acceptance Gate Example

`acceptance-gate.spec.ts` is a minimal reference showing how to enforce **Rule 3 (Honest Verification Gate)** from `AGENT_GUARDRAILS.md`.

## What Makes an Acceptance Test Honest
- **No silent API mocks:** The test hits your running app (`APP_BASE_URL`) and asserts the actual HTTP status code (`201`) and JSON payload.
- **Persistence check:** It reloads the browser (`page.reload()`) to confirm the write reached the database instead of living only in client state.
- **Negative & security coverage:** It verifies validation errors (`AC-02`) and unauthorized/IDOR rejection (`AC-03`).

## Running Against Your Project
Copy `acceptance-gate.spec.ts` into your Playwright test directory and run:

```bash
APP_BASE_URL=http://localhost:3000 npx playwright test acceptance-gate.spec.ts
```
