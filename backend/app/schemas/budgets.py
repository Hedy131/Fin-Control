from pydantic import BaseModel


class BudgetBase(BaseModel):
    name: str
    limit_amount: float
    month: str
    category_id: int | None = None


class BudgetCreate(BudgetBase):
    pass


class BudgetOut(BudgetBase):
    id: int

    class Config:
        from_attributes = True
