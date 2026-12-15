# Pending Decision Log (Business Logic Stop Gate Example)

This file demonstrates **Rule 2 (Business Logic Stop Gate)** from `AGENT_GUARDRAILS.md` in action.

During implementation of `01-FEATURE_SPEC.md`, the AI coding agent discovered an edge case that was not explicitly covered by `BR-02`. Instead of guessing a default and shipping silent behavior, the agent paused and logged the decision below.

---

## Decision #01 — Resolved

### PENDING DECISION
- **Topic:** Cancel behavior when a `draft` invoice exists (not yet `issued`)
- **What is ambiguous:** `BR-02` blocks cancellation when an invoice has `status = 'issued'`, but does not specify what to do when a `draft` invoice row already references `order_id`.
- **Option A:** Allow order cancellation and automatically mark the linked `draft` invoice as `void` inside the same DB transaction.
- **Option B:** Reject order cancellation with `409 Conflict` whenever *any* invoice row exists, regardless of invoice status.
- **Blocked files:** `src/modules/orders/cancel-order.service.ts`, `tests/orders-cancel.spec.ts`

### Human Resolution
- **Decision:** **Option A**
- **Approved by:** Engineering Lead (`2026-12-15`)
- **Spec Update:** Added `BR-02a` to `01-FEATURE_SPEC.md`: *Draft invoices (`status = 'draft'`) are atomically updated to `status = 'void'` in the same transaction as order cancellation; `issued` invoices still return `409 Conflict`.*
