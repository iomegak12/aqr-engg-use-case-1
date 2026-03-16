from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.openapi.utils import get_openapi
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from slowapi.middleware import SlowAPIMiddleware
from slowapi.util import get_remote_address

from app.config import settings
from app.routers import customers, health
from app.seeder import seed


@asynccontextmanager
async def lifespan(app: FastAPI):
    seed()
    yield


app = FastAPI(
    title="Customer Management API",
    lifespan=lifespan,
    description=(
        "A REST API for managing registered customer records in an in-memory collection.\n\n"
        "## Authentication\n"
        "All `/api/v1/` endpoints require an `X-API-Key` request header.\n\n"
        "## Rate Limiting\n"
        "Rate limiting is **disabled by default**. "
        "Set `RATE_LIMIT_ENABLED=true` in `.env` to enable per-IP limiting "
        "(default: 100 requests/minute)."
    ),
    version="0.1.0",
    license_info={"name": "MIT"},
)

if settings.RATE_LIMIT_ENABLED:
    limiter = Limiter(
        key_func=get_remote_address,
        default_limits=[f"{settings.RATE_LIMIT_RPM}/minute"],
    )
    app.state.limiter = limiter
    app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)
    app.add_middleware(SlowAPIMiddleware)

# CORS — must be added before any other middleware so it runs outermost.
# Origins are driven by CORS_ORIGINS in .env.
# allow_credentials=True enables cookies/auth headers from listed origins.
# When CORS_ORIGINS=* credentials must be False (browser security requirement).
_origins = settings.cors_origins_list
_allow_credentials = "*" not in _origins

app.add_middleware(
    CORSMiddleware,
    allow_origins=_origins,
    allow_credentials=_allow_credentials,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["X-API-Key"],
)

app.include_router(health.router)
app.include_router(customers.router)


def _custom_openapi() -> dict:
    """Override the default OpenAPI schema to explicitly register the API key
    security scheme and apply it to every protected operation.

    FastAPI's OpenAPI generator does not walk router-level `dependencies` deeply
    enough to auto-register security schemes defined inside nested dependencies.
    Without this override the `components/securitySchemes` section is absent,
    so Swagger UI never renders the Authorize button or the per-endpoint lock
    icons — even though the runtime guard is fully enforced.
    """
    if app.openapi_schema:
        return app.openapi_schema

    schema = get_openapi(
        title=app.title,
        version=app.version,
        description=app.description,
        routes=app.routes,
    )

    # 1. Register the security scheme so Swagger UI shows the Authorize button.
    schema.setdefault("components", {})
    schema["components"]["securitySchemes"] = {
        "APIKeyHeader": {
            "type": "apiKey",
            "in": "header",
            "name": "X-API-Key",
            "description": "Pass your API key in the **X-API-Key** request header.",
        }
    }

    # 2. Apply the security requirement to every operation except GET /health.
    #    Swagger UI reads this to show the lock icon and include the key in requests.
    for path, path_item in schema.get("paths", {}).items():
        if path == "/health":
            continue
        for operation in path_item.values():
            if isinstance(operation, dict):
                operation["security"] = [{"APIKeyHeader": []}]

    app.openapi_schema = schema
    return app.openapi_schema


app.openapi = _custom_openapi  # type: ignore[method-assign]
