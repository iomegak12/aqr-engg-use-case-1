from typing import Literal, Optional

from pydantic import BaseModel, Field


class CustomerCreate(BaseModel):
    customer_name: str = Field(..., min_length=1, max_length=200)
    customer_address: str = Field(..., min_length=1, max_length=500)
    customer_email: str = Field(..., min_length=1, max_length=200)
    customer_phone: str = Field(..., min_length=1, max_length=30)
    credit_limit: int = Field(..., ge=500, le=50000)


class CustomerUpdate(BaseModel):
    customer_name: Optional[str] = Field(None, min_length=1, max_length=200)
    customer_address: Optional[str] = Field(None, min_length=1, max_length=500)
    customer_email: Optional[str] = Field(None, min_length=1, max_length=200)
    customer_phone: Optional[str] = Field(None, min_length=1, max_length=30)
    credit_limit: Optional[int] = Field(None, ge=500, le=50000)


class CustomerResponse(BaseModel):
    customer_id: int
    customer_name: str
    customer_address: str
    customer_email: str
    customer_phone: str
    credit_limit: int
    active_status: Literal["active", "inactive"]
