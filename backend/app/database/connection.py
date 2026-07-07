import os
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql+psycopg://fincontrol:fincontrol@localhost:5432/fincontrol")

try:
    engine = create_engine(DATABASE_URL, pool_pre_ping=True)
except Exception:
    engine = create_engine("sqlite:///./fincontrol.db")

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()
