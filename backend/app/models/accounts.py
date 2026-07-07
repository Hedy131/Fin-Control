from sqlalchemy import Column, Float, Integer, String, Text

from app.database.connection import Base


class Account(Base):
    __tablename__ = "accounts"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    institution = Column(String(100), nullable=True)
    account_type = Column(String(50), nullable=False)
    balance = Column(Float, nullable=False, default=0.0)
    current_balance = Column(Float, nullable=False, default=0.0)
    currency = Column(String(10), nullable=False, default="KZ")
    color = Column(String(20), nullable=True)
    icon = Column(String(50), nullable=True)
    description = Column(Text, nullable=True)
