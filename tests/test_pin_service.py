import sys
from pathlib import Path

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "backend"))

from app.database.connection import Base
from app.models import AppSetting
from app.security.pin_service import PinService


def test_default_pin_is_created():
    engine = create_engine("sqlite:///:memory:")
    TestingSessionLocal = sessionmaker(bind=engine)
    Base.metadata.create_all(bind=engine)

    db = TestingSessionLocal()
    service = PinService(db)
    service.ensure_default_pin()
    pin_hash = db.query(AppSetting).filter(AppSetting.key == "pin_hash").first()

    assert pin_hash is not None
    assert pin_hash.value != ""
    assert service.verify_pin("1234") is True


def test_reset_pin_restores_default_pin():
    engine = create_engine("sqlite:///:memory:")
    TestingSessionLocal = sessionmaker(bind=engine)
    Base.metadata.create_all(bind=engine)

    db = TestingSessionLocal()
    service = PinService(db)
    service.change_pin("9999")

    service.reset_to_default_pin()

    assert service.verify_pin("1234") is True
    assert service.verify_pin("9999") is False
