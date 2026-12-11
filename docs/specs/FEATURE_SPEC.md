# Feature Specification: <Feature Name>

- **Status:** Draft | Approved | Implemented | Verified
- **Owner:** <Name>
- **Last Updated:** YYYY-MM-DD

---

## 1. Problem & Objective

Describe the exact user or system problem being solved and the measurable outcome.

---

## 2. Scope & Non-Goals

### In Scope
- <Specific capability 1>
- <Specific capability 2>

### Non-Goals (Explicitly Excluded)
- <Out-of-scope item 1 — prevents agent scope creep>
- <Out-of-scope item 2>

---

## 3. Data Model / Schema Delta

List tables, columns, constraints, indexes, and migration notes.

| Table | Column | Type | Constraints | Notes |
|---|---|---|---|---|
| `example_items` | `id` | `uuid` | PK | |
| `example_items` | `owner_id` | `uuid` | NOT NULL, FK | Used for RBAC/IDOR checks |
| `example_items` | `status` | `text` | NOT NULL | `draft \| active \| archived` |

---

## 4. API Contract

### `POST /api/<resource>`
- **Auth:** Authenticated user (`member` or `admin`)
- **Request Body:**
  ```json
  {
    "title": "string (1..120 chars)"
  }
  ```
- **Success Response (`201 Created`):**
  ```json
  {
    "id": "uuid",
    "title": "string",
    "status": "draft"
  }
  ```
- **Error Responses:**
  - `400 Bad Request` — invalid or missing fields
  - `401 Unauthorized` — missing/expired session
  - `403 Forbidden` — authenticated user lacks permission on target resource

---

## 5. Business Rules

Number every rule explicitly so tests and reviews can reference them by ID.

- **BR-01:** Only the resource owner (`owner_id === session.userId`) or an `admin` may update or delete a record.
- **BR-02:** State transitions follow `draft -> active -> archived`. Direct transition from `archived -> active` is rejected with `409 Conflict`.
- **BR-03:** Duplicate submissions with the same idempotency key return the original record without creating a duplicate.

---

## 6. Acceptance Criteria (Verification Gates)

Every criterion must be verifiable with a real command, API call, or E2E test.

- [ ] **AC-01 (Happy Path + Persistence):** Creating a record returns `201`, renders in the UI, and remains visible after a full page reload.
- [ ] **AC-02 (Validation):** Submitting an empty title returns `400` and displays a field-level validation error without mutating state.
- [ ] **AC-03 (RBAC / IDOR):** User B attempting `PATCH` or `DELETE` on User A's resource ID receives `403` (or `404` per policy) and the record remains unchanged in the database.
