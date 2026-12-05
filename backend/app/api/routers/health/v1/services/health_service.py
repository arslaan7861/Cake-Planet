"""Health service module (v1).

Encapsulates business and diagnostic logic for checking database and Redis availability.
"""

from datetime import datetime, timezone

from redis.asyncio import Redis
from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.routers.health.v1.schemas import HealthCheckResponse
from app.utils.logger import logger


class HealthService:
    """Service providing operational health check diagnostics."""

    @staticmethod
    async def check_health(db: AsyncSession, redis_client: Redis | None) -> HealthCheckResponse:
        """Executes diagnostic pings against PostgreSQL and Redis.

        Args:
            db (AsyncSession): Active asynchronous database session.
            redis_client (Redis | None): Active Redis client instance or None.

        Returns:
            HealthCheckResponse: Health check payload indicating system, DB, and Redis status.
        """
        # 1. Check PostgreSQL
        db_status = "unhealthy"
        try:
            result = await db.execute(text("SELECT 1"))
            if result.scalar() == 1:
                db_status = "connected"
        except Exception as exc:
            logger.error(f"Database health check failed: {exc}")
            db_status = f"error: {str(exc)}"

        # 2. Check Redis
        redis_status = "unhealthy"
        if redis_client:
            try:
                if await redis_client.ping():
                    redis_status = "connected"
            except Exception as exc:
                logger.error(f"Redis health check failed: {exc}")
                redis_status = f"error: {str(exc)}"
        else:
            redis_status = "unavailable"

        is_healthy = db_status == "connected" and redis_status == "connected"

        return HealthCheckResponse(
            status="healthy" if is_healthy else "degraded",
            database=db_status,
            redis=redis_status,
            timestamp=datetime.now(timezone.utc),
        )
