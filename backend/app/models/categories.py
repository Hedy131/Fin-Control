from sqlalchemy import Boolean, Column, Integer, String

from app.database.connection import Base


class Category(Base):
    __tablename__ = "categories"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    kind = Column(String(20), nullable=False)
    color = Column(String(20), nullable=True)
    is_custom = Column(Boolean, default=True)
