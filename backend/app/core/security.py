"""Core security and cryptographic utilities module.

Provides helper functions for bcrypt password hashing, verification, and JWT
token generation and decoding.
"""

from datetime import datetime, timedelta, timezone
from typing import Any

import bcrypt
import jwt

from app.config.settings import settings
from app.utils.exceptions import UnauthorizedException


def hash_password(password: str) -> str:
    """Hashes a plain-text password using bcrypt.

    Args:
        password (str): The plain-text password to hash.

    Returns:
        str: Salted bcrypt hashed password string.
    """
    pwd_bytes = password.encode("utf-8")
    salt = bcrypt.gensalt()
    return bcrypt.hashpw(pwd_bytes, salt).decode("utf-8")


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verifies a plain-text password against a bcrypt hashed password.

    Args:
        plain_password (str): The plain-text password candidate.
        hashed_password (str): The stored hashed password.

    Returns:
        bool: True if password matches hash, False otherwise.
    """
    try:
        return bcrypt.checkpw(
            plain_password.encode("utf-8"),
            hashed_password.encode("utf-8"),
        )
    except Exception:
        return False


def create_access_token(
    subject: str | int,
    extra_claims: dict[str, Any] | None = None,
    expires_delta: timedelta | None = None,
) -> str:
    """Generates an encoded JSON Web Token (JWT) access token.

    Args:
        subject (str | int): The primary identity identifier (e.g. user ID or email).
        extra_claims (dict[str, Any] | None): Optional additional claims dictionary.
        expires_delta (timedelta | None): Custom expiration duration.

    Returns:
        str: Encoded JWT token string.
    """
    if expires_delta:
        expire = datetime.now(timezone.utc) + expires_delta
    else:
        expire = datetime.now(timezone.utc) + timedelta(
            minutes=settings.app.access_token_expire_minutes
        )

    to_encode: dict[str, Any] = {
        "sub": str(subject),
        "exp": expire,
        "iat": datetime.now(timezone.utc),
    }

    if extra_claims:
        to_encode.update(extra_claims)

    return jwt.encode(
        to_encode,
        settings.app.secret_key,
        algorithm=settings.app.algorithm,
    )


def decode_access_token(token: str) -> dict[str, Any]:
    """Decodes and validates an encoded JWT access token.

    Args:
        token (str): Encoded JWT string.

    Returns:
        dict[str, Any]: Decoded claims dictionary payload.

    Raises:
        UnauthorizedException: If token is expired, corrupted, or invalid.
    """
    try:
        payload = jwt.decode(
            token,
            settings.app.secret_key,
            algorithms=[settings.app.algorithm],
        )
        return payload
    except jwt.ExpiredSignatureError:
        raise UnauthorizedException(message="Token has expired")
    except jwt.InvalidTokenError:
        raise UnauthorizedException(message="Could not validate credentials")
