# Customer Management API

A Python 3.12 **FastAPI** REST API for managing registered customer records in an in-memory collection.

---

## Features

- Full CRUD-style customer lifecycle: register, read, search, update, archive
- In-memory store with auto-incremented customer IDs
- Duplicate detection on email and phone at registration and update
- Partial updates (PATCH semantics)
- Soft-delete (archive) — archived customers are excluded from listings
- Case-insensitive partial search across name, address, and email
- `X-API-Key` header authentication on all customer endpoints
- Optional per-IP rate limiting (disabled by default, configurable via `.env`)
- OpenAPI / Swagger UI documentation included

---

## Prerequisites

- Python 3.12+
- pip
- Docker & Docker Compose *(optional)*

---

## Local Setup

```bash
# 1. Navigate to the back-end directory
cd back-end

# 2. Create and activate a virtual environment
python -m venv .venv

# Windows
.venv\Scripts\activate
# macOS / Linux
source .venv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Configure environment
copy .env.example .env    # Windows
# cp .env.example .env    # macOS / Linux

# 5. Start the server
uvicorn app.main:app --reload --port 8000
```

The API will be available at **http://localhost:8000**.

| URL | Description |
|---|---|
| http://localhost:8000/docs | Swagger UI (interactive) |
| http://localhost:8000/redoc | ReDoc documentation |
| http://localhost:8000/openapi.json | Raw OpenAPI schema |

---

## Running with Docker

```bash
docker compose up --build
```

The API will be available at **http://localhost:8000**.

> The `.env` file is loaded at runtime via `env_file` in `docker-compose.yml` and is **not** baked into the image.

---

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `API_KEY` | *(required)* | Secret key sent in the `X-API-Key` header |
| `RATE_LIMIT_ENABLED` | `false` | Set to `true` to enable per-IP rate limiting |
| `RATE_LIMIT_RPM` | `100` | Max requests per minute per IP (when rate limiting is enabled) |

---

## Authentication

All `/api/v1/` endpoints require the following request header:

```
X-API-Key: <your-api-key>
```

Missing or invalid keys return **403 Forbidden**. The `/health` endpoint is public and requires no authentication.

---

## API Endpoints

### Health

| Method | Path | Auth | Description |
|---|---|---|---|
| `GET` | `/health` | None | Returns service status and UTC timestamp |

**Example response:**
```json
{
  "status": "ok",
  "timestamp": "2026-03-16T10:00:00.000000+00:00"
}
```

---

### Customers

All endpoints below require the `X-API-Key` header.

| Method | Path | Description |
|---|---|---|
| `POST` | `/api/v1/customers` | Register a new customer |
| `GET` | `/api/v1/customers` | List all active customers |
| `GET` | `/api/v1/customers/{customer_id}` | Get a customer by ID |
| `GET` | `/api/v1/customers/search` | Find customers (partial match) |
| `PATCH` | `/api/v1/customers/{customer_id}` | Update customer fields (partial) |
| `PATCH` | `/api/v1/customers/{customer_id}/archive` | Archive a customer (soft delete) |

---

### Customer Fields

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `customer_id` | `int` | Auto-generated | Read-only |
| `customer_name` | `string` | Required, 1–200 chars | |
| `customer_address` | `string` | Required, 1–500 chars | Free-text |
| `customer_email` | `string` | Required, unique | |
| `customer_phone` | `string` | Required, unique | |
| `credit_limit` | `int` | 500 – 50,000 | |
| `active_status` | `string` | `active` / `inactive` | Set by system |

---

### Register Customer — `POST /api/v1/customers`

**Request body:**
```json
{
  "customer_name": "Ramkumar",
  "customer_address": "123 Main Street, Chennai",
  "customer_email": "ramkumar@example.com",
  "customer_phone": "9876543210",
  "credit_limit": 10000
}
```

**Responses:** `201 Created` | `409 Conflict` (duplicate email or phone) | `422 Validation Error`

---

### Find Customers — `GET /api/v1/customers/search`

At least one query parameter is required. Multiple parameters use **AND** logic.

| Parameter | Description |
|---|---|
| `name` | Partial name match (case-insensitive) |
| `address` | Partial address match (case-insensitive) |
| `email` | Partial email match (case-insensitive) |

**Example:** `GET /api/v1/customers/search?name=ram&address=chennai`

---

### Update Customer — `PATCH /api/v1/customers/{customer_id}`

Send only the fields you want to change. All fields are optional.

```json
{
  "customer_name": "Ramkumar Updated",
  "credit_limit": 25000
}
```

**Responses:** `200 OK` | `404 Not Found` | `409 Conflict` (duplicate email or phone) | `422 Validation Error`

---

### Archive Customer — `PATCH /api/v1/customers/{customer_id}/archive`

Sets `active_status` to `inactive`. Archived customers are excluded from `GET /api/v1/customers` and search results.

**Responses:** `200 OK` | `404 Not Found`

---

## License

[MIT](LICENSE) © 2026 Ramkumar
