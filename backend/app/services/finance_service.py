from datetime import datetime
from sqlalchemy.orm import Session

from app.models import Account, Transaction


class FinanceService:
    def __init__(self, db: Session):
        self.db = db

    def get_dashboard_summary(self) -> dict:
        month_start = datetime.now().replace(day=1)
        transactions = self.db.query(Transaction).filter(Transaction.date >= month_start.date()).all()
        income = sum(t.amount for t in transactions if t.transaction_type == "income")
        expense = sum(t.amount for t in transactions if t.transaction_type == "expense")
        total_balance = sum(account.current_balance for account in self.db.query(Account).all())
        return {
            "total_balance": round(total_balance, 2),
            "monthly_income": round(income, 2),
            "monthly_expense": round(expense, 2),
            "monthly_savings": round(income - expense, 2),
        }
