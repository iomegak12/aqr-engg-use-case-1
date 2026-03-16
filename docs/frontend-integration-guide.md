# Frontend Integration Guide — Customer Management API

**Target**: React 18 | **Audience**: Senior Developer  
**API Version**: 0.1.0 | **OpenAPI Spec**: `GET /openapi.json`

---

## 1. Base URLs

| Environment | Base URL |
|---|---|
| Local development | `http://localhost:8000` |
| Production | `https://your-production-domain.com` *(replace before deploy)* |

All customer endpoints are prefixed with `/api/v1`. The health endpoint sits at the root.

---

## 2. Authentication

### Mechanism

Every request to `/api/v1/*` **must** include the following HTTP header:

```
X-API-Key: <your-api-key>
```

- The header name is case-insensitive (`x-api-key` works too) but prefer the canonical form.
- A missing or incorrect key returns **403 Forbidden** — no retry logic is appropriate.
- The `/health` endpoint requires **no authentication**.

### React 18 Integration Pattern

Store the key outside your React component tree. Recommended options (in order of preference):

| Option | Where to store | Notes |
|---|---|---|
| Build-time env var | `REACT_APP_API_KEY` in `.env.local` | Never commit `.env.local` to git |
| Runtime config endpoint | Fetch from a secure config endpoint at app init | Best for production |
| Context/store | `React.createContext` or Zustand/Redux | Sourced from one of the above |

Add the header to every API call using a **centralised HTTP client** (e.g. an `axios` instance or a `fetch` wrapper) so the key is never scattered across components.

### Error Response Shape (403)

```json
{
  "detail": "Invalid or missing API key."
}
```

**Suggested UI action**: Redirect to an error/login page. Do not expose the API key value in UI error messages.

---

## 3. Common Response Conventions

### Customer Object (all read/write responses)

```json
{
  "customer_id": 1,
  "customer_name": "Arjun Ramesh Iyer",
  "customer_address": "12, Thirumalai Nagar, Adyar, Chennai - 600020, Tamil Nadu",
  "customer_email": "arjun.iyer@example.in",
  "customer_phone": "9841012345",
  "credit_limit": 25000,
  "active_status": "active"
}
```

### Field Contracts

| Field | Type | Constraints | Read-only |
|---|---|---|---|
| `customer_id` | `integer` | Auto-assigned, 1-based increment | Yes |
| `customer_name` | `string` | 1–200 chars, required | No |
| `customer_address` | `string` | 1–500 chars, free-text, required | No |
| `customer_email` | `string` | 1–200 chars, unique (case-insensitive), required | No |
| `customer_phone` | `string` | 1–30 chars, unique (exact match), required | No |
| `credit_limit` | `integer` | 500 – 50,000 inclusive, required | No |
| `active_status` | `"active"` \| `"inactive"` | Set by server; `"active"` on registration | Yes |

### Validation Error Response Shape (422)

FastAPI returns structured validation errors:

```json
{
  "detail": [
    {
      "type": "missing",
      "loc": ["body", "customer_email"],
      "msg": "Field required",
      "input": { ... }
    }
  ]
}
```

Map `detail[n].loc` to highlight the specific field in your form. The last element of `loc` is always the field name.

### General Error Response Shape (all other errors)

```json
{
  "detail": "Human-readable error message."
}
```

---

## 4. Endpoints

### 4.1 Health Check

**`GET /health`** — No authentication required.

Use this on app startup and for periodic liveness polling.

#### Response — 200 OK

```json
{
  "status": "ok",
  "timestamp": "2026-03-16T10:30:00.123456+00:00"
}
```

| Field | Type | Notes |
|---|---|---|
| `status` | `string` | Always `"ok"` when server is running |
| `timestamp` | `string` | ISO 8601 UTC datetime |

#### Status Codes

| Code | Meaning | Suggested UI Action |
|---|---|---|
| `200` | Server is healthy | No action — proceed normally |
| Network error / no response | Server is down | Show a "Service unavailable" banner; block further API calls until healthy |

---

### 4.2 Register Customer

**`POST /api/v1/customers`** — Requires `X-API-Key`.

#### Request Body (`application/json`)

All fields are required.

```json
{
  "customer_name": "Vikram Anand Sharma",
  "customer_address": "7, Connaught Place, New Delhi - 110001, Delhi",
  "customer_email": "vikram.sharma@example.in",
  "customer_phone": "9810123456",
  "credit_limit": 50000
}
```

#### Response — 201 Created

Returns the full customer object with the server-assigned `customer_id` and `active_status: "active"`.

```json
{
  "customer_id": 21,
  "customer_name": "Vikram Anand Sharma",
  "customer_address": "7, Connaught Place, New Delhi - 110001, Delhi",
  "customer_email": "vikram.sharma@example.in",
  "customer_phone": "9810123456",
  "credit_limit": 50000,
  "active_status": "active"
}
```

#### Status Codes

| Code | Meaning | Suggested UI Action |
|---|---|---|
| `201` | Customer created | Navigate to customer detail page; show success toast |
| `403` | Invalid / missing API key | See [Section 2](#2-authentication) |
| `409` | Email **or** phone already registered | Inline field error: *"This email is already registered"* / *"This phone number is already registered"* |
| `422` | Validation failure (missing field, out-of-range `credit_limit`, etc.) | Map `detail[n].loc` → highlight invalid fields inline |

---

### 4.3 Get All Active Customers

**`GET /api/v1/customers`** — Requires `X-API-Key`.

Returns **only** customers with `active_status = "active"`. Archived customers are excluded automatically.

#### Request

No body, no query parameters.

#### Response — 200 OK

```json
[
  {
    "customer_id": 1,
    "customer_name": "Arjun Ramesh Iyer",
    "customer_address": "12, Thirumalai Nagar, Adyar, Chennai - 600020, Tamil Nadu",
    "customer_email": "arjun.iyer@example.in",
    "customer_phone": "9841012345",
    "credit_limit": 25000,
    "active_status": "active"
  },
  { "...": "..." }
]
```

Returns an **empty array `[]`** (not null) when there are no active customers.

#### Status Codes

| Code | Meaning | Suggested UI Action |
|---|---|---|
| `200` | Success (including empty list) | Render list; show empty-state component when `length === 0` |
| `403` | Invalid / missing API key | See [Section 2](#2-authentication) |

---

### 4.4 Get Customer by ID

**`GET /api/v1/customers/{customer_id}`** — Requires `X-API-Key`.

`{customer_id}` is a positive integer path parameter.

#### Response — 200 OK

Returns a single customer object (see [Section 3](#3-common-response-conventions)).  
Note: archived customers (`active_status: "inactive"`) **are** returned by this endpoint — only listing/search excludes them.

#### Status Codes

| Code | Meaning | Suggested UI Action |
|---|---|---|
| `200` | Customer found | Render detail view |
| `403` | Invalid / missing API key | See [Section 2](#2-authentication) |
| `404` | Customer not found | Show "Customer not found" page; offer navigation back to list |
| `422` | `customer_id` is not a valid integer (e.g. `/customers/abc`) | Prevent non-integer navigation at the routing layer |

---

### 4.5 Find Customers (Search)

**`GET /api/v1/customers/search`** — Requires `X-API-Key`.

#### Query Parameters

At least **one** parameter is required. Multiple parameters use **AND** logic.

| Parameter | Type | Match type |
|---|---|---|
| `name` | `string` | Partial, case-insensitive |
| `address` | `string` | Partial, case-insensitive |
| `email` | `string` | Partial, case-insensitive |

**Example URL**: `GET /api/v1/customers/search?name=arjun&address=chennai`

Only **active** customers are searched. Archived customers never appear in results.

#### Response — 200 OK

```json
[
  {
    "customer_id": 1,
    "customer_name": "Arjun Ramesh Iyer",
    "customer_address": "12, Thirumalai Nagar, Adyar, Chennai - 600020, Tamil Nadu",
    "customer_email": "arjun.iyer@example.in",
    "customer_phone": "9841012345",
    "credit_limit": 25000,
    "active_status": "active"
  }
]
```

Returns an **empty array `[]`** when no customers match. Returns all active customers if query param values are empty strings — validate on the client side before sending.

#### Status Codes

| Code | Meaning | Suggested UI Action |
|---|---|---|
| `200` | Search executed | Render results; show "No results found" when `length === 0` |
| `403` | Invalid / missing API key | See [Section 2](#2-authentication) |
| `422` | No query parameters provided at all | Disable the search button until at least one field has a value; never call this endpoint with zero params |

---

### 4.6 Update Customer

**`PATCH /api/v1/customers/{customer_id}`** — Requires `X-API-Key`.

PATCH semantics — send **only the fields you want to change**. Omitted fields retain their current values.

#### Request Body (`application/json`)

All fields are optional. At least one must be present.

```json
{
  "customer_name": "Vikram A. Sharma",
  "credit_limit": 45000
}
```

#### Response — 200 OK

Returns the full updated customer object.

```json
{
  "customer_id": 3,
  "customer_name": "Vikram A. Sharma",
  "customer_address": "7, Connaught Place, New Delhi - 110001, Delhi",
  "customer_email": "vikram.sharma@example.in",
  "customer_phone": "9810123456",
  "credit_limit": 45000,
  "active_status": "active"
}
```

#### Status Codes

| Code | Meaning | Suggested UI Action |
|---|---|---|
| `200` | Update applied | Refresh customer detail view; show success toast |
| `403` | Invalid / missing API key | See [Section 2](#2-authentication) |
| `404` | Customer not found | Show "Customer not found" error |
| `409` | Updated email **or** phone conflicts with another customer | Inline field error on email/phone field |
| `422` | Validation failure **or** empty body sent | Highlight invalid fields; disable Save if form is untouched |

---

### 4.7 Archive Customer (Soft Delete)

**`PATCH /api/v1/customers/{customer_id}/archive`** — Requires `X-API-Key`.

Sets `active_status` to `"inactive"`. The customer record is **not deleted** — it can still be retrieved by ID. The customer will no longer appear in list (`GET /api/v1/customers`) or search results.

#### Request

No body required.

#### Response — 200 OK

Returns the updated customer object with `active_status: "inactive"`.

```json
{
  "customer_id": 5,
  "customer_name": "Rajesh Kumar Gupta",
  "customer_address": "23, Park Street, Kolkata - 700016, West Bengal",
  "customer_email": "rajesh.gupta@example.in",
  "customer_phone": "9830045678",
  "credit_limit": 30000,
  "active_status": "inactive"
}
```

#### Status Codes

| Code | Meaning | Suggested UI Action |
|---|---|---|
| `200` | Customer archived | Remove customer from the active list view; show undo-capable toast if needed |
| `403` | Invalid / missing API key | See [Section 2](#2-authentication) |
| `404` | Customer not found | Show "Customer not found" error |

> **Note**: There is no `unarchive` endpoint in v0.1.0. Archiving is currently a one-way operation from the UI perspective.

---

## 5. Error Handling Strategy

### Recommended React 18 Pattern

Centralise all error handling in your HTTP client layer. Do not duplicate error-mapping logic in components.

| HTTP Status | Category | React handling recommendation |
|---|---|---|
| `403` | Auth failure | Global handler → redirect to auth error page |
| `404` | Not found | Component-level → render "not found" state |
| `409` | Business conflict | Component-level → map `detail` string to field-level error state |
| `422` | Validation | Component-level → map `detail` array (`loc` + `msg`) to form field errors |
| `429` | Rate limit exceeded | Global handler → show "Too many requests, please slow down" banner with retry-after awareness |
| `500` | Server error | Global handler → show generic error toast; log to monitoring |
| Network error | Connectivity | Global handler → show "Cannot reach server" banner; use `/health` to poll recovery |

### 422 `detail` Array Structure

```json
{
  "detail": [
    {
      "type": "greater_than_equal",
      "loc": ["body", "credit_limit"],
      "msg": "Input should be greater than or equal to 500",
      "input": 100
    }
  ]
}
```

Extract the field name: `detail[n].loc[detail[n].loc.length - 1]` → `"credit_limit"`.  
Extract the message: `detail[n].msg`.

---

## 6. Rate Limiting

Rate limiting is **disabled by default** in the API. When enabled (via server-side `.env`):

- Limit: **100 requests / minute per IP**
- Header returned on limit exceeded: standard `Retry-After` header (seconds)
- Status code: **429 Too Many Requests**

**React recommendation**: Implement debounce on search inputs (e.g. 300ms) to avoid triggering rate limits from keystroke-level requests.

---

## 7. Health Polling Pattern

Poll `GET /health` at app initialisation and optionally on a periodic interval to guard against displaying stale UI over a down backend.

Recommended approach:
- On app mount, call `/health` before loading data
- If `status !== "ok"` or the call fails: block the UI and show a service-unavailable state
- On success: proceed with data fetching from `/api/v1/*`
- Optional: set a polling interval (e.g. every 30s) and surface a banner if the server goes down mid-session

---

## 8. Endpoint Quick Reference

| Method | Path | Auth | Body | Success |
|---|---|---|---|---|
| `GET` | `/health` | None | None | `200` |
| `POST` | `/api/v1/customers` | `X-API-Key` | `CustomerCreate` JSON | `201` |
| `GET` | `/api/v1/customers` | `X-API-Key` | None | `200` array |
| `GET` | `/api/v1/customers/{id}` | `X-API-Key` | None | `200` object |
| `GET` | `/api/v1/customers/search?name=&address=&email=` | `X-API-Key` | None | `200` array |
| `PATCH` | `/api/v1/customers/{id}` | `X-API-Key` | `CustomerUpdate` JSON (partial) | `200` |
| `PATCH` | `/api/v1/customers/{id}/archive` | `X-API-Key` | None | `200` |

---

## 9. Interactive Reference

When the API server is running, the full interactive OpenAPI documentation is available at:

| URL | Tool |
|---|---|
| `http://localhost:8000/docs` | Swagger UI — click **Authorize**, enter the API key, then execute requests interactively |
| `http://localhost:8000/redoc` | ReDoc — clean read-only reference |
| `http://localhost:8000/openapi.json` | Raw OpenAPI 3.1 JSON schema — importable into Postman, Insomnia, etc. |
