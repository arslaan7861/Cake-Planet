"""Custom domain and application exception definitions.

Defines the base AppException and standard HTTP-mapped exception classes
that carry structured messages and field-level validation errors.
"""

from fastapi import status


class AppException(Exception):
    """Base exception for all application-level errors.

    Args:
        message (str): Human-readable error message explaining what failed.
        status_code (int): HTTP status code to return. Defaults to 400.
        errors (list[dict[str, str]] | None): Optional list of field-specific errors.
    """

    def __init__(
        self,
        message: str,
        status_code: int = status.HTTP_400_BAD_REQUEST,
        errors: list[dict[str, str]] | None = None,
    ):
        self.message = message
        self.status_code = status_code
        self.errors = errors or []
        super().__init__(self.message)


class NotFoundException(AppException):
    """Exception raised when a requested resource is not found (HTTP 404)."""

    def __init__(
        self,
        message: str = "Resource not found",
        errors: list[dict[str, str]] | None = None,
    ):
        super().__init__(
            message=message,
            status_code=status.HTTP_404_NOT_FOUND,
            errors=errors,
        )


class BadRequestException(AppException):
    """Exception raised for invalid client requests or parameters (HTTP 400)."""

    def __init__(
        self,
        message: str = "Bad request",
        errors: list[dict[str, str]] | None = None,
    ):
        super().__init__(
            message=message,
            status_code=status.HTTP_400_BAD_REQUEST,
            errors=errors,
        )


class UnauthorizedException(AppException):
    """Exception raised when authentication is missing or invalid (HTTP 401)."""

    def __init__(
        self,
        message: str = "Unauthorized",
        errors: list[dict[str, str]] | None = None,
    ):
        super().__init__(
            message=message,
            status_code=status.HTTP_401_UNAUTHORIZED,
            errors=errors,
        )


class ForbiddenException(AppException):
    """Exception raised when authenticated user lacks permissions (HTTP 403)."""

    def __init__(
        self,
        message: str = "Forbidden",
        errors: list[dict[str, str]] | None = None,
    ):
        super().__init__(
            message=message,
            status_code=status.HTTP_403_FORBIDDEN,
            errors=errors,
        )


class ConflictException(AppException):
    """Exception raised when a duplicate resource or conflicting state exists (HTTP 409)."""

    def __init__(
        self,
        message: str = "Resource conflict",
        errors: list[dict[str, str]] | None = None,
    ):
        super().__init__(
            message=message,
            status_code=status.HTTP_409_CONFLICT,
            errors=errors,
        )


class UnprocessableEntityException(AppException):
    """Exception raised when payload is semantically invalid (HTTP 422)."""

    def __init__(
        self,
        message: str = "Unprocessable entity",
        errors: list[dict[str, str]] | None = None,
    ):
        super().__init__(
            message=message,
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            errors=errors,
        )


class InternalServerException(AppException):
    """Exception raised for unhandled internal failures (HTTP 500)."""

    def __init__(
        self,
        message: str = "Internal server error",
        errors: list[dict[str, str]] | None = None,
    ):
        super().__init__(
            message=message,
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            errors=errors,
        )
