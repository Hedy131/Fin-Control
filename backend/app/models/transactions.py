from sqlalchemy import Column, Date, Float, ForeignKey, Integer, String, Text, Boolean
from sqlalchemy.orm import relationship

from app.database.connection import Base


class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True, index=True)
    transaction_type = Column(String(20), nullable=False)
    date = Column(Date, nullable=False)
    description = Column(String(200), nullable=False)
    amount = Column(Float, nullable=False)
    category_id = Column(Integer, ForeignKey("categories.id"), nullable=True)
    account_id = Column(Integer, ForeignKey("accounts.id"), nullable=True)
    observation = Column(Text, nullable=True)
    tags = Column(String(300), nullable=True)
    recurring = Column(Boolean, default=False)

    category = relationship("Category")
    account = relationship("Account")
