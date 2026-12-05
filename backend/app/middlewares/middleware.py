"""Custom application middleware module.

Provides request lifecycle middleware for request ID tracking, correlation headers,
and diagnostic request logging.
"""

import uuid
from typing import Callable

from fastapi import Request, Response
from starlette.middleware.base import BaseHTTPMiddleware   

from app.utils.logger import logger, request_id_ctx_var


class RequestIdMiddleware(BaseHTTPMiddleware):
    """Middleware that assigns or propagates a unique Request ID across the async context."""

    async def dispatch(self, request: Request, call_next: Callable) -> Response:
        """Processes the request, setting the request_id context variable and response header.

        Args:
            request (Request): The incoming FastAPI request.
            call_next (Callable): The next middleware or route handler.

        Returns:
            Response: The HTTP response with X-Request-ID attached.
        """
        request_id = request.headers.get("X-Request-ID") or uuid.uuid4().hex
        token = request_id_ctx_var.set(request_id)
        request.state.request_id = request_id

        logger.info(f"Incoming request {request.method} {request.url.path}")

        try:
            response: Response = await call_next(request)
            response.headers["X-Request-ID"] = request_id
            return response
        finally:
            request_id_ctx_var.reset(token)
