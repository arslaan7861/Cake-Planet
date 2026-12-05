"""Redis and caching dependency injection module.

Provides FastAPI dependencies for accessing the application-wide Redis client
and CacheService stored on app.state.
"""

from fastapi import Request
from redis.asyncio import Redis

from app.core.cache import CacheService
from app.utils.exceptions import AppException


def get_redis(request: Request) -> Redis:
    """FastAPI dependency retrieving the shared Redis client from app.state.

    Args:
        request (Request): The incoming HTTP request.

    Returns:
        Redis: The active Redis client instance.

    Raises:
        AppException: If Redis has not been initialized on app.state.
    """
    redis_client = getattr(request.app.state, "redis", None)
    if redis_client is None:
        raise AppException(message="Redis service is not available", status_code=503)
    return redis_client


def get_cache_service(request: Request) -> CacheService:
    """FastAPI dependency providing a configured CacheService instance.

    Args:
        request (Request): The incoming HTTP request.

    Returns:
        CacheService: The cache service wrapper instance.
    """
    redis_client = get_redis(request)
    return CacheService(redis_client=redis_client)
