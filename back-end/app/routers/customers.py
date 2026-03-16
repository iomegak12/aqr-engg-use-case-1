from typing import Optional

from fastapi import APIRouter, HTTPException, Query, Security, status

from app.auth import verify_api_key
from app.models import CustomerCreate, CustomerResponse, CustomerUpdate
from app.store import store

# Security() (not Depends()) is required here so FastAPI's OpenAPI generator
# propagates the security requirement to every operation on this router.
# Without it the spec has no security field on these operations and Swagger UI
# renders them as unprotected — even though the guard runs at runtime.
router = APIRouter(
    prefix="/api/v1/customers",
    tags=["Customers"],
    dependencies=[Security(verify_api_key)],
)


@router.post(
    "",
    response_model=CustomerResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Register a new customer",
    description=(
        "Creates a new customer record. "
        "Returns **409** if the email or phone number is already registered."
    ),
)
async def register_customer(payload: CustomerCreate) -> dict:
    if store.email_exists(payload.customer_email):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="A customer with this email address is already registered.",
        )
    if store.phone_exists(payload.customer_phone):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="A customer with this phone number is already registered.",
        )
    return store.add(
        customer_name=payload.customer_name,
        customer_address=payload.customer_address,
        customer_email=payload.customer_email,
        customer_phone=payload.customer_phone,
        credit_limit=payload.credit_limit,
    )


@router.get(
    "/search",
    response_model=list[CustomerResponse],
    summary="Find customers by name, address, or email",
    description=(
        "Searches active customers using partial, case-insensitive matching. "
        "At least one query parameter (`name`, `address`, or `email`) is required. "
        "Multiple parameters are combined with **AND** logic."
    ),
)
async def find_customers(
    name: Optional[str] = Query(None, description="Partial customer name (case-insensitive)"),
    address: Optional[str] = Query(None, description="Partial address (case-insensitive)"),
    email: Optional[str] = Query(None, description="Partial email (case-insensitive)"),
) -> list[dict]:
    if not any([name, address, email]):
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="At least one search parameter (name, address, email) must be provided.",
        )
    results: list[dict] = []
    for customer in store.get_all_active():
        if name and name.lower() not in customer["customer_name"].lower():
            continue
        if address and address.lower() not in customer["customer_address"].lower():
            continue
        if email and email.lower() not in customer["customer_email"].lower():
            continue
        results.append(customer)
    return results


@router.get(
    "",
    response_model=list[CustomerResponse],
    summary="Get all active customers",
    description="Returns a list of all customers whose status is **active**.",
)
async def get_customers() -> list[dict]:
    return store.get_all_active()


@router.get(
    "/{customer_id}",
    response_model=CustomerResponse,
    summary="Get a customer by ID",
    description="Returns the customer record for the given ID. Returns **404** if not found.",
)
async def get_customer(customer_id: int) -> dict:
    customer = store.get(customer_id)
    if customer is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Customer with ID {customer_id} not found.",
        )
    return customer


@router.patch(
    "/{customer_id}/archive",
    response_model=CustomerResponse,
    summary="Archive a customer (soft delete)",
    description=(
        "Sets the customer's `active_status` to `inactive`. "
        "Archived customers are excluded from list and search results."
    ),
)
async def archive_customer(customer_id: int) -> dict:
    customer = store.get(customer_id)
    if customer is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Customer with ID {customer_id} not found.",
        )
    return store.archive(customer_id)  # type: ignore[return-value]


@router.patch(
    "/{customer_id}",
    response_model=CustomerResponse,
    summary="Update customer fields",
    description=(
        "Partially updates a customer record (PATCH semantics). "
        "Only the fields included in the request body are modified. "
        "Returns **409** if the updated email or phone conflicts with an existing record."
    ),
)
async def update_customer(customer_id: int, payload: CustomerUpdate) -> dict:
    customer = store.get(customer_id)
    if customer is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Customer with ID {customer_id} not found.",
        )
    updates = payload.model_dump(exclude_none=True)
    if not updates:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="At least one field must be provided for update.",
        )
    if "customer_email" in updates and store.email_exists(
        updates["customer_email"], exclude_id=customer_id
    ):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="A customer with this email address is already registered.",
        )
    if "customer_phone" in updates and store.phone_exists(
        updates["customer_phone"], exclude_id=customer_id
    ):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="A customer with this phone number is already registered.",
        )
    return store.update(customer_id, updates)  # type: ignore[return-value]
