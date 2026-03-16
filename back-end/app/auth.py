from fastapi import HTTPException, Security, status
from fastapi.security import APIKeyHeader

from app.config import settings

# auto_error=True: FastAPI rejects missing header with 403 before the function is called.
# This also causes FastAPI to emit the security requirement in the OpenAPI spec,
# so Swagger UI correctly shows the lock icon and Authorize dialog on all protected endpoints.
_api_key_header = APIKeyHeader(name="X-API-Key", auto_error=True)


async def verify_api_key(api_key: str = Security(_api_key_header)) -> str:
    # Header presence is already guaranteed by auto_error=True above.
    # Only the value check is needed here.
    if api_key != settings.API_KEY:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Invalid or missing API key.",
        )
    return api_key
