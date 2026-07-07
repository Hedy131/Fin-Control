from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import SessionLocal
from app.models import AppSetting
from app.schemas.settings import SettingsOut, SettingsUpdate

router = APIRouter()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("", response_model=SettingsOut)
def get_settings(db: Session = Depends(get_db)):
    currency = db.query(AppSetting).filter(AppSetting.key == "currency").first()
    theme = db.query(AppSetting).filter(AppSetting.key == "theme").first()
    date_format = db.query(AppSetting).filter(AppSetting.key == "date_format").first()
    return {
        "currency": currency.value if currency else "KZ",
        "theme": theme.value if theme else "dark",
        "date_format": date_format.value if date_format else "DD-MM-YYYY",
    }


@router.put("", response_model=SettingsOut)
def update_settings(payload: SettingsUpdate, db: Session = Depends(get_db)):
    for key, value in payload.model_dump(exclude_none=True).items():
        setting = db.query(AppSetting).filter(AppSetting.key == key).first()
        if setting is None:
            db.add(AppSetting(key=key, value=str(value)))
        else:
            setting.value = str(value)
    db.commit()
    return get_settings(db=db)
