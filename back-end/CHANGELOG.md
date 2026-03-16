# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [0.1.0] — 2026-03-16

### Added

- Initial release of the Customer Management REST API
- Python 3.12 + FastAPI application served by Uvicorn
- In-memory customer record store with auto-incremented integer IDs
- **`POST /api/v1/customers`** — register a new customer
- **`GET /api/v1/customers`** — list all active customers
- **`GET /api/v1/customers/{id}`** — retrieve a customer by ID
- **`GET /api/v1/customers/search`** — find customers by partial, case-insensitive name, address, or email (AND logic)
- **`PATCH /api/v1/customers/{id}`** — partial update of customer fields (PATCH semantics)
- **`PATCH /api/v1/customers/{id}/archive`** — soft-delete (archive) a customer
- **`GET /health`** — public health check endpoint returning status and UTC timestamp
- `X-API-Key` header authentication for all customer endpoints
- Duplicate detection on email and phone number at registration and update
- `credit_limit` validation: must be between 500 and 50,000
- Optional per-IP rate limiting via `.env` (`RATE_LIMIT_ENABLED`, `RATE_LIMIT_RPM`)
- OpenAPI / Swagger UI documentation at `/docs`
- Dockerfile using `python:3.12-slim` with non-root user
- Docker Compose configuration (no `version` field, port 8000)
- `.env` / `.env.example` configuration files
- `.gitignore` and `.dockerignore`
- MIT License
- `README.md` with setup, Docker usage, and endpoint reference
- `CONTRIBUTING.md` with contribution guidelines
