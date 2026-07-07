from pydantic import BaseModel


class SettingsOut(BaseModel):
    currency: str
    theme: str
    date_format: str


class SettingsUpdate(BaseModel):
    currency: str | None = None
    theme: str | None = None
    date_format: str | None = None
