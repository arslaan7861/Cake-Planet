"""Health router module (v1).

Defines HTTP routes for monitoring API status, database, and Redis.
"""

from fastapi import APIRouter, Depends, Request, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.dependencies.database import get_db
from app.api.routers.health.v1.schemas import HealthCheckResponse
from app.api.routers.health.v1.services.health_service import HealthService

router = APIRouter()


@router.get(
    "",
    response_model=HealthCheckResponse,
    status_code=status.HTTP_200_OK,
    summary="Health Check",
    description="Returns the current operational status of the API, PostgreSQL, and Redis.",
)
async def check_health(
    request: Request,
    db: AsyncSession = Depends(get_db),
) -> HealthCheckResponse:
    """Endpoint verifying system health, PostgreSQL, and Redis connectivity.

    Args:
        request (Request): Current HTTP request instance to access app.state.redis.
        db (AsyncSession): Injected database session dependency.

    Returns:
        HealthCheckResponse: Structured health status response.
    """
    redis_client = getattr(request.app.state, "redis", None)
    return await HealthService.check_health(db=db, redis_client=redis_client)
