from sqlalchemy.orm import Session

from app.database.connection import SessionLocal
from app.models import AppSetting, Account, Category, Budget


def seed_initial_data() -> None:
    db: Session = SessionLocal()
    try:
        if not db.query(AppSetting).filter(AppSetting.key == "pin_hash").first():
            db.add(AppSetting(key="pin_hash", value=""))
        if not db.query(AppSetting).filter(AppSetting.key == "pin_set").first():
            db.add(AppSetting(key="pin_set", value="false"))
        if not db.query(AppSetting).filter(AppSetting.key == "currency").first():
            db.add(AppSetting(key="currency", value="KZ"))
        if not db.query(AppSetting).filter(AppSetting.key == "theme").first():
            db.add(AppSetting(key="theme", value="dark"))
        if not db.query(AppSetting).filter(AppSetting.key == "date_format").first():
            db.add(AppSetting(key="date_format", value="DD-MM-YYYY"))

        if not db.query(Account).first():
            db.add(Account(name="Carteira", account_type="wallet", institution="", balance=0.0, currency="KZ", color="#4f46e5", icon="wallet"))

        if not db.query(Category).first():
            categories = [
                Category(name="Salário", kind="income", color="#10b981", is_custom=False),
                Category(name="Investimentos", kind="income", color="#3b82f6", is_custom=False),
                Category(name="Negócios", kind="income", color="#8b5cf6", is_custom=False),
                Category(name="Alimentação", kind="expense", color="#ef4444", is_custom=False),
                Category(name="Transporte", kind="expense", color="#f59e0b", is_custom=False),
                Category(name="Habitação", kind="expense", color="#6366f1", is_custom=False),
                Category(name="Saúde", kind="expense", color="#ec4899", is_custom=False),
                Category(name="Lazer", kind="expense", color="#14b8a6", is_custom=False),
                Category(name="Educação", kind="expense", color="#84cc16", is_custom=False),
                Category(name="Outros", kind="expense", color="#64748b", is_custom=False),
            ]
            db.add_all(categories)

        if not db.query(Budget).first():
            db.add(Budget(name="Orçamento Mensal", limit_amount=5000.0, month="2026-07", category_id=None))

        db.commit()
    finally:
        db.close()
