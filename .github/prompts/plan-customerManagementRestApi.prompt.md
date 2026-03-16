# Plan: Customer Management REST API (FastAPI)

## Overview
Build a Python 3.12 FastAPI-based REST API for managing customer records in an in-memory collection. Placed directly under `back-end/`. All decisions confirmed by Ramkumar.

## Decisions
- **Location**: `back-end/` directly
- **customer_address**: single free-text string
- **Duplicate check**: reject registration if email OR phone already exists
- **Archived customers**: excluded by default from `get_customers` and `find_customers`
- **Rate limiting**: disabled by default; 100 req/min per IP when enabled via `.env`
- **API key**: single key in `.env` → `aqr-api-l9FDX2zLyETvD6y9x6aZZZVavlpRH99i`, passed as `X-API-Key` header
- **Health endpoint**: returns `{ status, timestamp }`
- **update_customer**: PATCH semantics — only provided fields updated
- **Port**: 8000

## Project Structure

```
back-end/
├── app/
│   ├── __init__.py
│   ├── main.py           # FastAPI app, lifespan, rate-limit middleware wiring, CORS/OpenAPI config
│   ├── config.py         # pydantic-settings Settings class loading .env
│   ├── auth.py           # X-API-Key dependency
│   ├── models.py         # Pydantic request/response schemas
│   ├── store.py          # In-memory dict store + auto-increment id
│   └── routers/
│       ├── __init__.py
│       ├── customers.py  # All 6 customer endpoints
│       └── health.py     # GET /health
├── .env
├── .env.example
├── .gitignore
├── .dockerignore
├── Dockerfile
├── docker-compose.yml    # no version field
├── requirements.txt
├── README.md
├── CONTRIBUTING.md       # Ramkumar as main contributor
├── CHANGELOG.md          # v0.1.0
└── LICENSE               # MIT
```

## API Endpoints (all under /api/v1 prefix, auth required except /health)

| Method | Path | Function |
|--------|------|----------|
| POST | /api/v1/customers | register_customer |
| GET | /api/v1/customers/{customer_id} | get_customer |
| GET | /api/v1/customers | get_customers (active only) |
| GET | /api/v1/customers/search?name=&address=&email= | find_customers (partial, case-insensitive) |
| PATCH | /api/v1/customers/{customer_id}/archive | archive_customer |
| PATCH | /api/v1/customers/{customer_id} | update_customer |
| GET | /health | health check (no auth) |

## Implementation Steps

### Phase 1 – Core Infrastructure
1. Create `requirements.txt` (fastapi, uvicorn[standard], pydantic-settings, slowapi, python-dotenv)
2. Create `app/config.py` — `Settings` class using pydantic-settings loading from `.env`: API_KEY, RATE_LIMIT_ENABLED (bool, default False), RATE_LIMIT_RPM (int, default 100)
3. Create `app/store.py` — `CustomerStore` class: dict[int, Customer], thread-safe auto-increment counter
4. Create `app/models.py` — Pydantic models: `CustomerCreate`, `CustomerUpdate` (all Optional fields), `CustomerResponse`, `CustomerSearchResult`
5. Create `app/auth.py` — `verify_api_key` FastAPI dependency using `X-API-Key` header, compares against `settings.API_KEY`

### Phase 2 – Routers
6. Create `app/routers/health.py` — `GET /health` → `{ status: "ok", timestamp: ISO8601 }`, no auth
7. Create `app/routers/customers.py` — all 6 endpoints with auth dependency:
   - POST: validate credit_limit 500–50000, check duplicate email/phone, auto-increment id, set active_status="active"
   - GET /{id}: raise 404 if not found
   - GET /: return only active customers (active_status="active")
   - GET /search: at least one query param required; partial case-insensitive match on name/address/email; active only
   - PATCH /{id}/archive: set active_status="inactive"
   - PATCH /{id}: update only provided fields, re-validate credit_limit if provided

### Phase 3 – App Wiring
8. Create `app/main.py` — FastAPI app with title/description/version for OpenAPI, include routers, conditionally attach slowapi `RateLimitMiddleware` based on `RATE_LIMIT_ENABLED`
9. Create `.env` and `.env.example`

### Phase 4 – Docker & Project Files
10. Create `Dockerfile` — python:3.12-slim base, non-root user, EXPOSE 8000, CMD uvicorn
11. Create `docker-compose.yml` — no `version:` field, env_file: .env, port 8000:8000
12. Create `.dockerignore`
13. Create `.gitignore`

### Phase 5 – Documentation
14. Create `LICENSE` — MIT, Ramkumar
15. Create `README.md` — setup, run locally, Docker usage, endpoint reference, auth usage
16. Create `CONTRIBUTING.md` — Ramkumar as main contributor, contribution guidelines
17. Create `CHANGELOG.md` — v0.1.0 initial release

## Key Library Choices
- `slowapi` — rate limiting for FastAPI (wraps `limits` library), limiter applied per-IP
- `pydantic-settings` — typed .env config
- `uvicorn[standard]` — includes websockets + httptools for production perf

## Verification
1. Run `uvicorn app.main:app --reload --port 8000` from `back-end/` and confirm Swagger UI at http://localhost:8000/docs
2. Hit `GET /health` without API key — should return 200
3. Hit `GET /api/v1/customers` without `X-API-Key` — should return 403
4. Register a customer with valid payload — should return 201
5. Register same email again — should return 409 Conflict
6. Archive a customer, then `GET /api/v1/customers` — archived customer should not appear
7. `GET /api/v1/customers/search?name=ram` — partial case-insensitive match
8. Enable `RATE_LIMIT_ENABLED=true` in `.env`, send 101 requests — 101st should return 429
9. Build Docker image and run — verify same behavior on port 8000
