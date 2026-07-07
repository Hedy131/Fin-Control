import os
from datetime import datetime, timedelta
from typing import Optional

import bcrypt
from sqlalchemy.orm import Session

from app.database.connection import SessionLocal
from app.models import AppSetting

ATTEMPT_LIMIT = int(os.getenv("PIN_ATTEMPT_LIMIT", "5"))
LOCKOUT_SECONDS = int(os.getenv("PIN_LOCKOUT_SECONDS", "300"))


class PinService:
    def __init__(self, db: Optional[Session] = None):
        self.db = db or SessionLocal()

    def _get_setting(self, key: str) -> Optional[str]:
        setting = self.db.query(AppSetting).filter(AppSetting.key == key).first()
        return setting.value if setting else None

    def _set_setting(self, key: str, value: str) -> None:
        setting = self.db.query(AppSetting).filter(AppSetting.key == key).first()
        if setting is None:
            self.db.add(AppSetting(key=key, value=value))
        else:
            setting.value = value
        self.db.commit()

    def ensure_default_pin(self) -> bool:
        pin_hash = self._get_setting("pin_hash")
        pin_set = self._get_setting("pin_set")
        if not pin_hash or pin_set != "true":
            self.change_pin("1234")
            return True
        return False

    def change_pin(self, new_pin: str) -> None:
        hashed = bcrypt.hashpw(new_pin.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")
        self._set_setting("pin_hash", hashed)
        self._set_setting("pin_set", "true")

    def reset_to_default_pin(self) -> None:
        self.change_pin("1234")

    def verify_pin(self, candidate: str) -> bool:
        pin_hash = self._get_setting("pin_hash") or ""
        if not pin_hash:
            self.ensure_default_pin()
            pin_hash = self._get_setting("pin_hash") or ""

        if not pin_hash:
            return False

        current_attempts = int(self._get_setting("failed_attempts") or "0")
        locked_until = self._get_setting("locked_until")
        if locked_until and datetime.fromisoformat(locked_until) > datetime.utcnow():
            return False

        is_valid = bcrypt.checkpw(candidate.encode("utf-8"), pin_hash.encode("utf-8"))
        if is_valid:
            self._set_setting("failed_attempts", "0")
            self._set_setting("locked_until", "")
            return True

        current_attempts += 1
        self._set_setting("failed_attempts", str(current_attempts))
        if current_attempts >= ATTEMPT_LIMIT:
            lock_until = datetime.utcnow() + timedelta(seconds=LOCKOUT_SECONDS)
            self._set_setting("locked_until", lock_until.isoformat())
        return False

    def is_setup(self) -> bool:
        return (self._get_setting("pin_set") or "false") == "true"

    def get_status(self) -> dict:
        return {
            "is_setup": self.is_setup(),
            "attempt_limit": ATTEMPT_LIMIT,
            "lockout_seconds": LOCKOUT_SECONDS,
        }
