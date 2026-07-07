from datetime import date
from pydantic import BaseModel


class TransactionBase(BaseModel):
    transaction_type: str
    date: date
    description: str
    amount: float
    category_id: int | None = None
    account_id: int | None = None
    observation: str | None = None
    tags: str | None = None
    recurring: bool = False


class TransactionCreate(TransactionBase):
    pass


class TransactionOut(TransactionBase):
    id: int

    class Config:
        from_attributes = True
