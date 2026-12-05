"""API Version 1 router registry.

This template keeps only the health endpoint needed to validate the application
infrastructure and provide a clean starting point for new features.
"""

from fastapi import APIRouter

from app.api.routers.health.v1.router import router as health_router

v1_router = APIRouter(prefix="/v1")

v1_router.include_router(health_router, prefix="/health", tags=["Health v1"])
