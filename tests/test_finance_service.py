import sys
from datetime import date
from pathlib import Path

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "backend"))

from app.database.connection import Base
from app.models import Account, Transaction
from app.services.finance_service import FinanceService


def test_dashboard_summary_uses_monthly_transactions():
    engine = create_engine("sqlite:///:memory:")
    TestingSessionLocal = sessionmaker(bind=engine)
    Base.metadata.create_all(bind=engine)

    db = TestingSessionLocal()
    db.add(Account(name="Carteira", account_type="wallet", balance=1000, current_balance=1000, currency="KZ"))
    db.add(Transaction(transaction_type="income", date=date(2026, 7, 1), description="Salário", amount=5000, account_id=1))
    db.add(Transaction(transaction_type="expense", date=date(2026, 7, 3), description="Alimentação", amount=300, account_id=1))
    db.commit()

    summary = FinanceService(db).get_dashboard_summary()
    assert summary["monthly_income"] == 5000.0
    assert summary["monthly_expense"] == 300.0
    assert summary["monthly_savings"] == 4700.0
