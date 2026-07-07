from pydantic import BaseModel


class CategoryBase(BaseModel):
    name: str
    kind: str
    color: str | None = None
    is_custom: bool = True


class CategoryCreate(CategoryBase):
    pass


class CategoryOut(CategoryBase):
    id: int

    class Config:
        from_attributes = True
