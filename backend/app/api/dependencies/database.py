"""Database session dependency module.

Provides FastAPI dependency injectors for acquiring per-request
asynchronous database sessions.
"""

from typing import AsyncGenerator

from sqlalchemy.ext.asyncio import AsyncSession

from app.database.session import async_session_maker


async def get_db() -> AsyncGenerator[AsyncSession, None]:
    """FastAPI dependency that yields an isolated asynchronous database session.

    Ensures the session context is properly closed after request processing completes.

    Yields:
        AsyncSession: An active SQLAlchemy asynchronous database session.
    """
    async with async_session_maker() as session:
        yield session
