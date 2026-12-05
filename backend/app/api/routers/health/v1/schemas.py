"""Health check Pydantic schemas module (v1).

Defines response contracts for service, database, and Redis health inspection endpoints.
"""

from datetime import datetime

from pydantic import Field

from app.core.schemas import CamelModel


class HealthCheckResponse(CamelModel):
    """Schema representing service health status, PostgreSQL, and Redis connectivity.

    Attributes:
        status (str): Operational state ('healthy', 'degraded', 'unhealthy').
        database (str): Connection status of PostgreSQL database.
        redis (str): Connection status of Redis in-memory cache.
        timestamp (datetime): UTC timestamp when the health check was executed.
    """

    status: str = Field(..., description="Overall service status", examples=["healthy"])
    database: str = Field(..., description="Database connection state", examples=["connected"])
    redis: str = Field(..., description="Redis cache connection state", examples=["connected"])
    timestamp: datetime = Field(..., description="UTC execution timestamp")
