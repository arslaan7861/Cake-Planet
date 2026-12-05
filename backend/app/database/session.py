"""Database connection and session configuration module.

This module initializes the asynchronous SQLAlchemy engine and session factory
used throughout the application to interact with PostgreSQL.
"""

from sqlalchemy.ext.asyncio import AsyncEngine, AsyncSession, create_async_engine
from sqlalchemy.orm import sessionmaker

from app.config.settings import settings

# Global asynchronous database engine instance
engine: AsyncEngine = create_async_engine(
    settings.DATABASE_URL,
    echo=False,
    future=True,
    pool_pre_ping=True,
)

# Async session factory for spawning per-request database sessions
async_session_maker: sessionmaker = sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,
)
