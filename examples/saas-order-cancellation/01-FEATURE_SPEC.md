# Feature Specification: Order Cancellation & Invoice Lock

- **Status:** Approved
- **Owner:** Engineering / Product
- **Service:** Billing API (`src/modules/orders/`)
- **Last Updated:** 2026-12-15

---

## 1. Problem & Objective

Workspace owners need to cancel or remove draft/pending orders without breaking accounting integrity when an invoice has already been issued.

Previously, an AI coding agent implemented a hard `DELETE /api/orders/:id` endpoint without checking invoice status or workspace ownership, causing orphaned invoice records and an IDOR vulnerability.

---

## 2. Scope & Non-Goals

### In Scope
- `POST /api/orders/:id/cancel` — transitions `draft` or `pending` orders to `cancelled`.
- `DELETE /api/orders/:id` — soft-deletes (`archived_at`) cancelled/draft orders with no issued invoice.
- Server-side workspace & role ownership verification on both endpoints.
- Idempotency key support on `POST /api/orders/:id/cancel`.

### Non-Goals (Explicitly Excluded)
- Automatic Stripe refund execution (handled asynchronously by billing worker via `outbox_events`).
- Bulk cancellation endpoints.
- Hard deletion of rows from the `orders` table.

---

## 3. Data Model / Schema Delta (PostgreSQL)

```sql
ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'pending', 'paid', 'cancelled')),
  ADD COLUMN IF NOT EXISTS archived_at TIMESTAMPTZ NULL,
  ADD COLUMN IF NOT EXISTS cancelled_by UUID NULL REFERENCES users(id);

CREATE INDEX IF NOT EXISTS idx_orders_workspace_active
  ON orders (workspace_id, id)
  WHERE archived_at IS NULL;
```

| Table | Column | Type | Constraints | Notes |
|---|---|---|---|---|
| `orders` | `id` | `uuid` | PK | |
| `orders` | `workspace_id` | `uuid` | NOT NULL, FK | Required in every `WHERE` clause (IDOR guard) |
| `orders` | `status` | `text` | NOT NULL, CHECK | `draft \| pending \| paid \| cancelled` |
| `orders` | `archived_at` | `timestamptz` | NULL | Non-null means soft-deleted |
| `invoices` | `order_id` | `uuid` | NOT NULL, FK | Blocks deletion if `status = 'issued'` |

---

## 4. API Contract

### `POST /api/orders/:id/cancel`
- **Auth:** Authenticated user with role `owner` or `billing_admin` in `order.workspace_id`.
- **Headers:** `Idempotency-Key: <uuid>` (optional on retry; returns existing cancelled state).
- **Success (`200 OK`):**
  ```json
  {
    "id": "ord_01J...",
    "status": "cancelled",
    "cancelled_at": "2026-12-15T09:00:00Z"
  }
  ```
- **Errors:**
  - `401 Unauthorized` — missing/invalid session
  - `403 Forbidden` — user is not `owner`/`billing_admin` of the order's workspace
  - `404 Not Found` — order does not exist in user's workspace (or already archived)
  - `409 Conflict` — order is already `paid` with an issued invoice

### `DELETE /api/orders/:id`
- **Auth:** Authenticated `owner` of `order.workspace_id`.
- **Success (`200 OK`):** `{ "id": "ord_01J...", "archived_at": "2026-12-15T09:05:00Z" }`
- **Errors:**
  - `403 Forbidden` — member role or cross-workspace access attempt
  - `409 Conflict` — an invoice with `status = 'issued'` exists for this order

---

## 5. Business Rules

- **BR-01 (Ownership / IDOR):** Every single-record query must scope by `WHERE id = $1 AND workspace_id = $2`. Never trust `workspace_id` from the request body.
- **BR-02 (Invoice Lock):** If `invoices` contains any row for `order_id` with `status = 'issued'`, both `cancel` and `DELETE` must return `409 Conflict` with `{ "code": "INVOICE_ISSUED" }`.
- **BR-03 (Soft Delete Only):** `DELETE /api/orders/:id` sets `archived_at = NOW()` inside a transaction and appends an `order.archived` record to `audit_logs`. Hard `DELETE` is forbidden.
- **BR-04 (Idempotent Cancel):** Calling `POST /api/orders/:id/cancel` on an already-cancelled order returns `200 OK` with the existing state without emitting a duplicate audit log.

---

## 6. Acceptance Criteria (Verification Gates)

- [ ] **AC-01 (Happy Path + Persistence):** Cancelling a `pending` order returns `200`, updates the badge to `Cancelled` in the UI, and remains `Cancelled` after `page.reload()`.
- [ ] **AC-02 (Invoice Lock — `409`):** Attempting `DELETE /api/orders/:id` on an order with an issued invoice returns `409` (`INVOICE_ISSUED`) and leaves `archived_at IS NULL` in DB.
- [ ] **AC-03 (RBAC / IDOR — `403`/`404`):** A user from Workspace B calling `DELETE /api/orders/:id` with Workspace A's order ID receives `403` or `404`, and the order remains untouched.
- [ ] **AC-04 (Idempotency):** Re-sending `POST /api/orders/:id/cancel` twice creates only 1 `audit_logs` entry.
