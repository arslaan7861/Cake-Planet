"""Redis caching service module.

Provides a structured interface for interacting with the Redis key-value store,
handling JSON serialization, deserialization, key expiration, and deletion.
"""

import json
from typing import Any

from redis.asyncio import Redis

from app.utils.logger import logger


class CacheService:
    """Service wrapping Redis operations with structured caching helpers.

    Args:
        redis_client (Redis): An active Redis asynchronous client.
    """

    def __init__(self, redis_client: Redis):
        self.redis = redis_client

    async def get(self, key: str) -> Any | None:
        """Retrieves and deserializes a JSON value from the cache.

        Args:
            key (str): The unique cache key.

        Returns:
            Any | None: Deserialized Python data or None if cache miss / error.
        """
        try:
            val = await self.redis.get(key)
            if val is None:
                return None
            return json.loads(val)
        except Exception as exc:
            logger.error(f"Cache get error for key '{key}': {exc}")
            return None

    async def set(self, key: str, value: Any, expire_seconds: int = 300) -> bool:
        """Serializes and stores a value in Redis with a time-to-live (TTL).

        Args:
            key (str): The unique cache key.
            value (Any): JSON-serializable Python data.
            expire_seconds (int): Cache expiration in seconds. Defaults to 300 (5 minutes).

        Returns:
            bool: True if successfully cached, False otherwise.
        """
        try:
            serialized = json.dumps(value, default=str)
            await self.redis.set(name=key, value=serialized, ex=expire_seconds)
            return True
        except Exception as exc:
            logger.error(f"Cache set error for key '{key}': {exc}")
            return False

    async def delete(self, key: str) -> bool:
        """Deletes a key from Redis.

        Args:
            key (str): The cache key to delete.

        Returns:
            bool: True if deleted or non-existent, False if error occurred.
        """
        try:
            await self.redis.delete(key)
            return True
        except Exception as exc:
            logger.error(f"Cache delete error for key '{key}': {exc}")
            return False

    async def delete_pattern(self, pattern: str) -> int:
        """Deletes all keys matching a specific pattern (e.g. 'users:*').

        Args:
            pattern (str): The Redis key pattern.

        Returns:
            int: Number of keys deleted.
        """
        try:
            keys = [key async for key in self.redis.scan_iter(pattern)]
            if keys:
                return await self.redis.delete(*keys)
            return 0
        except Exception as exc:
            logger.error(f"Cache delete_pattern error for pattern '{pattern}': {exc}")
            return 0
