"""Centralized exception and error handling module.

Translates Pydantic validation errors, custom application exceptions,
SQLAlchemy database constraint errors, and unhandled server crashes into
a standardized JSON contract compatible with frontend form libraries.
"""

import re

from fastapi import HTTPException, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from pydantic import ValidationError
from sqlalchemy.exc import IntegrityError

from app.utils.exceptions import AppException
from app.utils.logger import logger

ROOT_LOCATION_KEYS = {"body", "query", "path", "header", "cookie"}


def normalize_validation_path(loc: tuple | list) -> str:
    """Normalizes raw Pydantic error location tuples into dot-notation field paths.

    Strips root wrappers (e.g. 'body', 'query', 'path') and joins the remaining
    segments using dot notation (e.g., ('body', 'assignments', 0, 'title') -> 'assignments.0.title').

    Args:
        loc (tuple | list): The raw location tuple from Pydantic error issues.

    Returns:
        str: Normalized dot-notated field path or 'unknown' if no segments remain.
    """
    segments = list(loc)
    if segments and segments[0] in ROOT_LOCATION_KEYS:
        segments = segments[1:]

    if not segments:
        return "unknown"

    return ".".join(str(seg) for seg in segments)


async def validation_exception_handler(
    request: Request,
    exc: RequestValidationError | ValidationError,
) -> JSONResponse:
    """Handles request and Pydantic validation failures.

    Args:
        request (Request): The incoming FastAPI HTTP request.
        exc (RequestValidationError | ValidationError): The captured validation exception.

    Returns:
        JSONResponse: Standardized 422 error payload containing field-level errors.
    """
    normalized_errors = []
    for issue in exc.errors():
        field_path = normalize_validation_path(issue.get("loc", ()))
        message = issue.get("msg", "Validation error")
        if message.startswith("Value error, "):
            message = message[len("Value error, ") :]

        normalized_errors.append(
            {
                "field": field_path,
                "message": message,
            }
        )

    top_message = normalized_errors[0]["message"] if normalized_errors else "Validation error"

    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={
            "success": False,
            "message": top_message,
            "errors": normalized_errors,
        },
    )


async def app_exception_handler(
    request: Request,
    exc: AppException,
) -> JSONResponse:
    """Handles custom AppException domain errors.

    Args:
        request (Request): The incoming FastAPI HTTP request.
        exc (AppException): The custom application exception instance.

    Returns:
        JSONResponse: Standardized error payload matching the exception's status code.
    """
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "success": False,
            "message": exc.message,
            "errors": exc.errors,
        },
    )


async def http_exception_handler(
    request: Request,
    exc: HTTPException,
) -> JSONResponse:
    """Handles Starlette and FastAPI HTTPExceptions.

    Args:
        request (Request): The incoming FastAPI HTTP request.
        exc (HTTPException): The captured HTTP exception.

    Returns:
        JSONResponse: Standardized error payload.
    """
    message = exc.detail if isinstance(exc.detail, str) else "An error occurred"
    errors = exc.detail.get("errors", []) if isinstance(exc.detail, dict) else []

    return JSONResponse(
        status_code=exc.status_code,
        content={
            "success": False,
            "message": message,
            "errors": errors,
        },
    )


async def integrity_error_handler(
    request: Request,
    exc: IntegrityError,
) -> JSONResponse:
    """Handles SQLAlchemy database integrity errors such as unique constraint violations.

    Args:
        request (Request): The incoming FastAPI HTTP request.
        exc (IntegrityError): The captured database integrity exception.

    Returns:
        JSONResponse: Standardized 422 error response detailing duplicate fields.
    """
    logger.warning(f"Database integrity error: {exc}")
    err_str = str(exc.orig) if hasattr(exc, "orig") and exc.orig else str(exc)

    field = "unknown"
    match = re.search(r"Key \((.*?)\)=", err_str)
    if match:
        field = match.group(1)
        message = f"{field.capitalize()} already exists"
    else:
        message = "A record with this value already exists"

    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={
            "success": False,
            "message": message,
            "errors": [{"field": field, "message": message}],
        },
    )


async def unhandled_exception_handler(
    request: Request,
    exc: Exception,
) -> JSONResponse:
    """Catch-all handler for unexpected internal server errors.

    Logs the full exception stack trace and returns a safe 500 JSON response.

    Args:
        request (Request): The incoming FastAPI HTTP request.
        exc (Exception): The unhandled exception.

    Returns:
        JSONResponse: Standardized 500 error response.
    """
    logger.exception(f"Unhandled server exception: {exc}")
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "success": False,
            "message": "Internal server error",
            "errors": [],
        },
    )
