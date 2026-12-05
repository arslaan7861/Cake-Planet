"""FastAPI application lifespan context manager.

Handles asynchronous startup initialization (PostgreSQL & Redis connectivity)
and graceful shutdown teardown (disposing DB pools & closing Redis connections).
"""

from contextlib import asynccontextmanager

from fastapi import FastAPI
from redis.asyncio import from_url as redis_from_url
from sqlalchemy import text

from app.config.settings import settings
from app.utils.logger import logger
from app.database.session import engine


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan context manager managing runtime singletons on app.state.

    Args:
        app (FastAPI): The root FastAPI application instance.

    Yields:
        None: Controls execution while the web server is running.
    """
    # ==================== STARTUP ====================
    logger.info(f"Starting {settings.PROJECT_NAME}...")

    # 1. Initialize & verify Database connection
    try:
        async with engine.connect() as conn:
            await conn.execute(text("SELECT 1"))
        logger.info("Database connection established successfully.")
    except Exception as exc:
        logger.warning(f"Database connection check during startup failed: {exc}")

    # 2. Initialize Redis Client & attach to app.state
    try:
        redis_client = redis_from_url(
            settings.REDIS_URL,
            encoding="utf-8",
            decode_responses=True,
        )
        await redis_client.ping()
        app.state.redis = redis_client
        logger.info("Redis cache connection established successfully.")
    except Exception as exc:
        logger.warning(f"Redis connection check during startup failed: {exc}")
        app.state.redis = None

    yield

    # ==================== SHUTDOWN ====================
    logger.info(f"Shutting down {settings.PROJECT_NAME}...")

    # 1. Close Redis connection
    if getattr(app.state, "redis", None):
        try:
            await app.state.redis.aclose()
            logger.info("Redis connection closed gracefully.")
        except Exception as exc:
            logger.error(f"Error closing Redis connection: {exc}")

    # 2. Dispose Database engine pool
    try:
        await engine.dispose()
        logger.info("Database connection pool disposed gracefully.")
    except Exception as exc:
        logger.error(f"Error disposing database engine: {exc}")
