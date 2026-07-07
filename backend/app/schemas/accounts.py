from pydantic import BaseModel


class AccountBase(BaseModel):
    name: str
    institution: str | None = None
    account_type: str
    balance: float = 0.0
    current_balance: float = 0.0
    currency: str = "KZ"
    color: str | None = None
    icon: str | None = None
    description: str | None = None


class AccountCreate(AccountBase):
    pass


class AccountOut(AccountBase):
    id: int

    class Config:
        from_attributes = True
