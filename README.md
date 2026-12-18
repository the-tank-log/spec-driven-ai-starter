# Spec-Driven AI Starter

A language-agnostic starter template and worked engineering example for developers building production software with AI coding agents (**Cursor**, **Claude Code**, **Codex**, **Windsurf**, **Antigravity**).

Most AI-assisted repos move fast on day 1 and start breaking by week 2 because of three repeatable failure modes:
1. **No Source of Truth** — Prompts replace written specs, so every session silently invents slightly different table columns, status enums, or API contracts.
2. **Mid-Sprint Context Drift** — Long chat threads fill up with stack traces and retries, dropping constraints and letting agents quietly guess business rules (refund windows, delete policies, permissions).
3. **Fake Verification** — Agents self-verify with shallow unit tests, mocked-out endpoints, or `HTTP 200` checks that hide broken browser rendering and missing backend RBAC.

---

## How the Workflow Runs

```mermaid
flowchart LR
    A["1. Written Spec<br/>/docs/specs/FEATURE_SPEC.md"] --> B{"2. Business Logic<br/>Stop Gate"}
    B -- "Rule missing / ambiguous" --> C["PAUSED<br/>PENDING DECISION<br/>(Option A / Option B)"]
    C -- "Human approves" --> A
    B -- "Spec complete" --> D["3. Scoped Implementation<br/>+ docs/HANDOFF.md"]
    D --> E["4. Honest Playwright Gate<br/>Real HTTP + Reload + 403 IDOR"]
```

---

## Worked Example (Start Here)

Want to see what filled-out production files look like before copying the blank templates? Read the complete end-to-end example for a **SaaS Order Cancellation & Invoice Lock** feature:

| File | What It Demonstrates |
|---|---|
| [`01-FEATURE_SPEC.md`](examples/saas-order-cancellation/01-FEATURE_SPEC.md) | Real PostgreSQL schema delta, API contracts (`200`/`403`/`409`), numbered Business Rules (`BR-01`..`BR-04`), and verifiable Acceptance Criteria (`AC-01`..`AC-04`) |
| [`02-PENDING_DECISION_LOG.md`](examples/saas-order-cancellation/02-PENDING_DECISION_LOG.md) | Real example of an AI agent pausing on an ambiguous draft-invoice rule and logging Option A vs Option B for human sign-off |
| [`03-HANDOFF.md`](examples/saas-order-cancellation/03-HANDOFF.md) | Real filled-out cross-session handoff with exact verification commands, modified files, and the next atomic step |
| [`04-PROMPTS.md`](examples/saas-order-cancellation/04-PROMPTS.md) | 3 copy-paste prompts for starting from spec, writing a clean session handoff, and enforcing honest Playwright E2E checks |
| [`acceptance-gate.spec.ts`](examples/playwright/acceptance-gate.spec.ts) | Minimal Playwright test asserting real HTTP `201`, database persistence across `page.reload()`, and `401`/`403`/`404` IDOR rejection |
| [`examples/prodweave-export/`](examples/prodweave-export/README.md) | Real 774-line Markdown blueprint exported directly from [Prodweave Live Demo](https://prodweave.thetanklog.com/?demo=true) (`25` components, `147` use cases, `29` ERD tables, `3` user flows) |

### Visual Spec Example (Exported From Prodweave Live Demo)

![Prodweave Interactive Feature Map — Mini Mart POS System](examples/prodweave-export/prodweave-feature-map.png)

---

## Repository Structure

```text
.
├── AGENT_GUARDRAILS.md                    # 5 hard engineering gates for every coding session
├── AGENTS.md                              # Entrypoint for Codex / Antigravity / generic agents
├── CLAUDE.md                              # Entrypoint for Claude Code
├── .cursorrules                           # Entrypoint for Cursor
├── docs/
│   ├── specs/
│   │   └── FEATURE_SPEC.md                # Blank reusable feature specification template
│   ├── HANDOFF.md                         # Blank cross-session handoff template
│   └── PRE_SHIP_CHECKLIST.md              # Migrations, RBAC/IDOR, idempotency, E2E checklist
└── examples/
    ├── saas-order-cancellation/           # Complete filled-out SaaS worked example + prompts
    │   ├── 01-FEATURE_SPEC.md
    │   ├── 02-PENDING_DECISION_LOG.md
    │   ├── 03-HANDOFF.md
    │   └── 04-PROMPTS.md
    └── playwright/
        ├── README.md
        └── acceptance-gate.spec.ts        # Minimal honest E2E acceptance test
```

---

## Quickstart

### Option A: Start a New Repository
1. Click **Use this template** → **Create a new repository** on GitHub.
2. Fill out `docs/specs/FEATURE_SPEC.md` (use `examples/saas-order-cancellation/01-FEATURE_SPEC.md` as a reference) before your first coding prompt.
3. Paste Prompt 1 from [`examples/saas-order-cancellation/04-PROMPTS.md`](examples/saas-order-cancellation/04-PROMPTS.md) into Cursor, Claude Code, or Antigravity.

### Option B: Drop Into an Existing Repository
Copy `AGENT_GUARDRAILS.md`, `AGENTS.md`, `CLAUDE.md`, `.cursorrules`, and `docs/` into your project root. Update paths inside `AGENT_GUARDRAILS.md` if your specs live outside `/docs/specs/`.

Want to draft ERDs, interactive feature maps, and function lists visually before writing Markdown? Try the free [Prodweave Live Demo](https://prodweave.thetanklog.com/?demo=true) (no login or API key required).

---

## Video Walkthroughs

Watch the step-by-step engineering breakdowns on the [Spec-Driven AI Builders YouTube Channel](https://www.youtube.com/@specdrivenai):

- [Why AI Coding Projects Break by Week 2 (Spec → Task → Proof)](https://youtu.be/Xe9EN27DA34)
- [Spec Before Prompting: Generate ERD & Function Lists Before Coding With AI](https://youtu.be/5CrZqHb0qzs)
- [Stop AI Coding Agents From Drifting Mid-Sprint](https://youtu.be/WV59JmTf8PA)
- [Stop AI Coding Agents From Faking Tests — 28 Playwright Acceptance Gates](https://youtu.be/BZtOEvoRWds)

---

## Community & Full Curriculum

Join **[Spec-Driven AI Builders](https://www.skool.com/spec-driven-ai-builders-9476)** on Skool:
- **Free Tier:** Full access to *Course 01 (Spec-Driven Foundations)* and *Course 02 (Production Guardrails, 4-File Context Management, Backend RBAC & IDOR, Pre-Ship Architecture)*.
- **Premium Tier ($19/mo Founding):** Self-hosted releases and deep-dive walkthroughs for **TaskForge MCP** (shared human/agent task board with a `Pending Decision` column) and **ProofGate MCP** (28-gate Playwright acceptance engine).

---

## License

[MIT](LICENSE) — Built by [@Thetanklog](https://x.com/Thetanklog)
