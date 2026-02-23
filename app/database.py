from sqlalchemy import create_engine, pool
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os

# Default to a local postgres database called 'library_db' on port 5432
DATABASE_URL = os.environ.get("DATABASE_URL", "postgresql://user:password@localhost:5432/library_db")

# Connection Pool Configuration
# - pool_size: Number of connections to keep open (default: 5)
# - max_overflow: Additional connections beyond pool_size (default: 10)
# - pool_timeout: Seconds to wait for connection before raising error (default: 30)
# - pool_recycle: Recycle connections after N seconds to prevent stale connections (default: 3600)
# - pool_pre_ping: Verify connection health before using (prevents using dead connections)
engine = create_engine(
    DATABASE_URL,
    poolclass=pool.QueuePool,
    pool_size=int(os.environ.get("DB_POOL_SIZE", 5)),
    max_overflow=int(os.environ.get("DB_MAX_OVERFLOW", 10)),
    pool_timeout=int(os.environ.get("DB_POOL_TIMEOUT", 30)),
    pool_recycle=int(os.environ.get("DB_POOL_RECYCLE", 3600)),
    pool_pre_ping=True,  # Verify connections before use
    echo=os.environ.get("SQL_ECHO", "false").lower() == "true",  # Log SQL queries (debug)
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    """
    Dependency function that yields a database session.
    Automatically handles session lifecycle and cleanup.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
