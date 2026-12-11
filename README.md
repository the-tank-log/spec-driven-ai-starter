# Spec-Driven AI Starter

A language-agnostic starter template for developers building production software with AI coding agents (Cursor, Claude Code, Codex, Windsurf, Antigravity).

Most AI-assisted projects move fast on day 1 and break by week 2 because of three failure modes:
1. **No Source of Truth** — prompts replace written specs, so every session invents a slightly different schema or API contract.
2. **Mid-Sprint Context Drift** — long chat threads drop business rules and silently modify unrelated files.
3. **Fake Verification** — agents write tests that mock away the real bug or assert trivial conditions to report "all green."

This repository provides the minimal file structure and agent guardrails to eliminate those three failure modes.

---

## Repository Structure

```text
.
├── AGENT_GUARDRAILS.md              # Core rules: Source of Truth, Stop Gate, Honest QA
├── AGENTS.md                        # Entrypoint for Codex / Antigravity / generic agents
├── CLAUDE.md                        # Entrypoint for Claude Code
├── .cursorrules                     # Entrypoint for Cursor
├── docs/
│   ├── specs/
│   │   └── FEATURE_SPEC.md          # Reusable feature specification template
│   ├── HANDOFF.md                   # Cross-session state & next-step handoff template
│   └── PRE_SHIP_CHECKLIST.md        # Pre-release engineering & security checklist
└── examples/
    └── playwright/
        ├── README.md                # How to adapt the acceptance-gate test
        └── acceptance-gate.spec.ts  # Minimal honest E2E acceptance test example
```

---

## Quickstart

### Option A: Start a New Repository
1. Click **Use this template** → **Create a new repository** on GitHub.
2. Clone your new repo and fill out `docs/specs/FEATURE_SPEC.md` before your first coding prompt.
3. Point your AI coding agent at `docs/specs/FEATURE_SPEC.md` and let `AGENTS.md` / `CLAUDE.md` / `.cursorrules` enforce the rules.

### Option B: Drop Into an Existing Repository
Copy `AGENT_GUARDRAILS.md`, `AGENTS.md`, `CLAUDE.md`, `.cursorrules`, and `docs/` into your project root. Update the paths inside `AGENT_GUARDRAILS.md` if your specs live outside `/docs/specs/`.

---

## The 3-Step Spec-Driven Workflow

### 1. Spec Before Prompting
Write the data model delta, API contract, business rules, and acceptance criteria in `docs/specs/FEATURE_SPEC.md` before asking an agent to edit code.
- Want to draft ERDs, function lists, and specs visually? Try the free [Prodweave Live Demo](https://prodweave.thetanklog.com/?demo=true) (no login or API key required).

### 2. Enforce Guardrails & Session Handoffs
- `AGENT_GUARDRAILS.md` forces the agent to **stop and flag `PENDING DECISION`** whenever a business rule is missing or contradicts the spec.
- At the end of every session, update `docs/HANDOFF.md` so the next session starts with verified state instead of guessing from git history.

### 3. Verify With Honest Acceptance Gates
Never accept "looks good" or mocked unit tests as proof of a user flow. Use `examples/playwright/acceptance-gate.spec.ts` as a reference for asserting:
- Real HTTP status codes and payloads
- Persisted state across a full page reload
- Negative / unauthorized (RBAC / IDOR) rejection paths

---

## Video Walkthroughs

Watch the step-by-step engineering breakdowns on the [Spec-Driven AI Builders YouTube Channel](https://www.youtube.com/@specdrivenai):

- [Why AI Coding Projects Break by Week 2](https://youtu.be/Xe9EN27DA34) — Overview of the 3 failure modes and the spec-driven workflow
- [Stop AI Coding Agents From Faking Tests — 28 Playwright Acceptance Gates](https://youtu.be/BZtOEvoRWds) — How to enforce real E2E verification

---

## Community & Full Curriculum

Join **[Spec-Driven AI Builders](https://www.skool.com/spec-driven-ai-builders-9476)** on Skool:
- **Free Tier:** Full access to *Course 01 (Spec-Driven Foundations)* and *Course 02 (Production Guardrails, Context Management, RBAC & Pre-Ship Architecture)*.
- **Premium Tier ($19/mo Founding):** Self-hosted releases and deep-dive walkthroughs for **TaskForge MCP** (shared human/agent task & state tracking) and **ProofGate MCP** (28-gate Playwright acceptance engine).

---

## License

[MIT](LICENSE)
