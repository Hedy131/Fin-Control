from sqlalchemy import Column, Float, Integer, String, ForeignKey

from app.database.connection import Base


class Budget(Base):
    __tablename__ = "budgets"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    limit_amount = Column(Float, nullable=False)
    month = Column(String(10), nullable=False)
    category_id = Column(Integer, ForeignKey("categories.id"), nullable=True)
