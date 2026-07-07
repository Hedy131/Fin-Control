from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import SessionLocal
from app.schemas.settings import SettingsOut
from app.security.pin_service import PinService

router = APIRouter()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/status", response_model=SettingsOut)
def get_status():
    return {"currency": "KZ", "theme": "dark", "date_format": "DD-MM-YYYY"}


@router.post("/verify")
def verify_pin(pin: str, db: Session = Depends(get_db)):
    service = PinService(db)
    service.ensure_default_pin()
    if service.verify_pin(pin):
        return {"authenticated": True}
    raise HTTPException(status_code=401, detail="PIN inválido")


@router.post("/change")
def change_pin(pin: str, db: Session = Depends(get_db)):
    service = PinService(db)
    if len(pin) != 4 or not pin.isdigit():
        raise HTTPException(status_code=400, detail="PIN deve ter 4 dígitos")
    service.change_pin(pin)
    return {"message": "PIN alterado com sucesso"}


@router.post("/reset")
def reset_pin(db: Session = Depends(get_db)):
    service = PinService(db)
    service.reset_to_default_pin()
    return {"message": "PIN restaurado para 1234"}
