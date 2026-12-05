"""Application configuration module.

Secrets stay in the local .env file, while environment-specific app configuration
is loaded from YAML files such as config.dev.yml, config.stage.yml, or config.prod.yml.
"""

import os
from pathlib import Path
from typing import Any

import yaml
from dotenv import load_dotenv
from pydantic import BaseModel, Field

BASE_DIR: Path = Path(__file__).resolve().parent.parent.parent
ENV_PATH = BASE_DIR / ".env"
DEFAULT_CONFIG_FILE = "config.yml"

load_dotenv(ENV_PATH, override=False)


class AppConfig(BaseModel):
    """Application metadata and security settings."""

    name: str = Field(default="My App", description="Project name")
    api_v1_str: str = Field(default="/api/v1", description="API v1 prefix")
    secret_key: str = Field(default="", description="JWT secret key")
    algorithm: str = Field(default="HS256", description="JWT hashing algorithm")
    access_token_expire_minutes: int = Field(default=60, description="Token expiration duration")
    cors_origins: list[str] = Field(
        default_factory=lambda: [
            "http://localhost:3000",
            "http://localhost:3001",
            "http://127.0.0.1:3000",
            "http://127.0.0.1:3001",
        ],
        description="Allowed CORS origin URLs",
    )
    cookie_name: str = Field(default="app_access_token", description="Name of the HttpOnly session cookie")


class DatabaseConfig(BaseModel):
    """Database connection parameters."""

    url: str = Field(default="", description="Database connection URL; prefer this in .env")
    host: str = Field(default="localhost")
    port: int = Field(default=5432)
    name: str = Field(default="app_db")
    user: str = Field(default="postgres")
    password: str = Field(default="")


class RedisConfig(BaseModel):
    """Redis in-memory cache settings."""

    url: str = Field(default="", description="Redis connection URL; prefer this in .env")
    host: str = Field(default="localhost")
    port: int = Field(default=6379)
    db: int = Field(default=0)


class OAuthConfig(BaseModel):
    """OAuth 2.0 configuration settings."""

    google_client_id: str = Field(default="", description="Google OAuth Client ID")
    google_client_secret: str = Field(default="", description="Google OAuth Client Secret")
    google_redirect_uri: str = Field(
        default="http://localhost:8000/api/v1/auth/oauth/google/callback",
        description="Google OAuth Redirect URI",
    )


class SmtpConfig(BaseModel):
    """SMTP configuration for email delivery."""

    smtp_host: str = Field(default="smtp.gmail.com", description="SMTP server hostname")
    smtp_port: int = Field(default=587, description="SMTP server port (e.g. 587, 465)")
    smtp_user: str = Field(default="", description="SMTP username / email")
    smtp_password: str = Field(default="", description="SMTP password")
    smtp_from_email: str = Field(default="noreply@example.com", description="Sender email address")


class Settings(BaseModel):
    """Root configuration object aggregating all sub-configurations."""

    app: AppConfig = Field(default_factory=AppConfig)
    database: DatabaseConfig = Field(default_factory=DatabaseConfig)
    redis: RedisConfig = Field(default_factory=RedisConfig)
    oauth: OAuthConfig = Field(default_factory=OAuthConfig)
    smtp: SmtpConfig = Field(default_factory=SmtpConfig)

    @property
    def PROJECT_NAME(self) -> str:
        return self.app.name

    @property
    def API_V1_STR(self) -> str:
        return self.app.api_v1_str

    @property
    def DATABASE_URL(self) -> str:
        if self.database.url:
            return self.database.url
        if self.database.user and self.database.password:
            return (
                f"postgresql+asyncpg://{self.database.user}:{self.database.password}"
                f"@{self.database.host}:{self.database.port}/{self.database.name}"
            )
        return "postgresql+asyncpg://postgres:postgres@localhost:5432/app_db"

    @property
    def REDIS_URL(self) -> str:
        if self.redis.url:
            return self.redis.url
        return f"redis://{self.redis.host}:{self.redis.port}/{self.redis.db}"


def _resolve_config_path() -> Path:
    """Resolve the active YAML config file from APP_CONFIG_FILE, APP_ENV, or the default config.yml."""
    config_file = os.getenv("APP_CONFIG_FILE") or os.getenv("CONFIG_FILE")

    if not config_file:
        app_env = (os.getenv("APP_ENV") or "development").strip().lower()
        config_file = f"config.{app_env}.yml" if app_env not in {"", "default"} else DEFAULT_CONFIG_FILE

    if Path(config_file).is_absolute():
        return Path(config_file)

    return BASE_DIR / config_file


def _load_yaml_config() -> dict[str, Any]:
    """Load the non-secret app configuration from the selected YAML file."""
    config_path = _resolve_config_path()
    if not config_path.exists():
        return {}

    with config_path.open("r", encoding="utf-8") as file:
        data = yaml.safe_load(file) or {}

    return data if isinstance(data, dict) else {}


def _apply_env_overrides(settings: Settings) -> Settings:
    """Apply secret values and override keys declared in .env."""
    env = os.environ

    if env.get("APP_SECRET_KEY"):
        settings.app.secret_key = env["APP_SECRET_KEY"]
    if env.get("APP_NAME"):
        settings.app.name = env["APP_NAME"]
    if env.get("APP_ALGORITHM"):
        settings.app.algorithm = env["APP_ALGORITHM"]
    if env.get("APP_ACCESS_TOKEN_EXPIRE_MINUTES"):
        settings.app.access_token_expire_minutes = int(env["APP_ACCESS_TOKEN_EXPIRE_MINUTES"])
    if env.get("APP_COOKIE_NAME"):
        settings.app.cookie_name = env["APP_COOKIE_NAME"]
    if env.get("APP_CORS_ORIGINS"):
        settings.app.cors_origins = [origin.strip() for origin in env["APP_CORS_ORIGINS"].split(",") if origin.strip()]

    if env.get("DATABASE_URL"):
        settings.database.url = env["DATABASE_URL"]
    if env.get("DATABASE_HOST"):
        settings.database.host = env["DATABASE_HOST"]
    if env.get("DATABASE_PORT"):
        settings.database.port = int(env["DATABASE_PORT"])
    if env.get("DATABASE_NAME"):
        settings.database.name = env["DATABASE_NAME"]
    if env.get("DATABASE_USER"):
        settings.database.user = env["DATABASE_USER"]
    if env.get("DATABASE_PASSWORD"):
        settings.database.password = env["DATABASE_PASSWORD"]

    if env.get("REDIS_URL"):
        settings.redis.url = env["REDIS_URL"]
    if env.get("REDIS_HOST"):
        settings.redis.host = env["REDIS_HOST"]
    if env.get("REDIS_PORT"):
        settings.redis.port = int(env["REDIS_PORT"])
    if env.get("REDIS_DB"):
        settings.redis.db = int(env["REDIS_DB"])

    if env.get("GOOGLE_CLIENT_ID"):
        settings.oauth.google_client_id = env["GOOGLE_CLIENT_ID"]
    if env.get("GOOGLE_CLIENT_SECRET"):
        settings.oauth.google_client_secret = env["GOOGLE_CLIENT_SECRET"]
    if env.get("GOOGLE_REDIRECT_URI"):
        settings.oauth.google_redirect_uri = env["GOOGLE_REDIRECT_URI"]

    if env.get("SMTP_HOST"):
        settings.smtp.smtp_host = env["SMTP_HOST"]
    if env.get("SMTP_PORT"):
        settings.smtp.smtp_port = int(env["SMTP_PORT"])
    if env.get("SMTP_USER"):
        settings.smtp.smtp_user = env["SMTP_USER"]
    if env.get("SMTP_PASSWORD"):
        settings.smtp.smtp_password = env["SMTP_PASSWORD"]
    if env.get("SMTP_FROM_EMAIL"):
        settings.smtp.smtp_from_email = env["SMTP_FROM_EMAIL"]

    return settings


def load_settings() -> Settings:
    """Load YAML config and then overlay values from the local .env file."""
    yaml_data = _load_yaml_config()
    settings = Settings.model_validate(yaml_data)
    return _apply_env_overrides(settings)


settings: Settings = load_settings()
