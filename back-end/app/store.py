import threading
from typing import Optional


class CustomerStore:
    def __init__(self) -> None:
        self._records: dict[int, dict] = {}
        self._lock = threading.Lock()
        self._counter: int = 0

    def _next_id(self) -> int:
        self._counter += 1
        return self._counter

    def add(
        self,
        customer_name: str,
        customer_address: str,
        customer_email: str,
        customer_phone: str,
        credit_limit: int,
    ) -> dict:
        with self._lock:
            customer_id = self._next_id()
            record = {
                "customer_id": customer_id,
                "customer_name": customer_name,
                "customer_address": customer_address,
                "customer_email": customer_email,
                "customer_phone": customer_phone,
                "credit_limit": credit_limit,
                "active_status": "active",
            }
            self._records[customer_id] = record
            return dict(record)

    def get(self, customer_id: int) -> Optional[dict]:
        record = self._records.get(customer_id)
        return dict(record) if record is not None else None

    def get_all_active(self) -> list[dict]:
        return [dict(r) for r in self._records.values() if r["active_status"] == "active"]

    def email_exists(self, email: str, exclude_id: Optional[int] = None) -> bool:
        for record in self._records.values():
            if record["customer_email"].lower() == email.lower():
                if exclude_id is None or record["customer_id"] != exclude_id:
                    return True
        return False

    def phone_exists(self, phone: str, exclude_id: Optional[int] = None) -> bool:
        for record in self._records.values():
            if record["customer_phone"] == phone:
                if exclude_id is None or record["customer_id"] != exclude_id:
                    return True
        return False

    def update(self, customer_id: int, updates: dict) -> Optional[dict]:
        with self._lock:
            if customer_id not in self._records:
                return None
            self._records[customer_id].update(updates)
            return dict(self._records[customer_id])

    def archive(self, customer_id: int) -> Optional[dict]:
        with self._lock:
            if customer_id not in self._records:
                return None
            self._records[customer_id]["active_status"] = "inactive"
            return dict(self._records[customer_id])


store = CustomerStore()
