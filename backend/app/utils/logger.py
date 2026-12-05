"""Application logging configuration module.

Provides structured stream logging with asynchronous request ID correlation
using Python's contextvars.
"""

import logging
import sys
from contextvars import ContextVar

# Context variable for holding the current asynchronous request ID
request_id_ctx_var: ContextVar[str] = ContextVar("request_id", default="-")


class RequestIdFilter(logging.Filter):
    """Logging filter that injects the current request ID into log records."""

    def filter(self, record: logging.LogRecord) -> bool:
        """Appends the active request_id context variable to the log record.

        Args:
            record (logging.LogRecord): The log record to process.

        Returns:
            bool: Always True to allow the record to be logged.
        """
        record.request_id = request_id_ctx_var.get()
        return True


def get_request_id() -> str:
    """Retrieves the current request ID from context.

    Returns:
        str: Active request ID string or '-' if outside a request context.
    """
    return request_id_ctx_var.get()


def setup_logger(name: str = "air_backend") -> logging.Logger:
    """Configures and returns a structured stream logger with request ID support.

    Args:
        name (str): The logger identifier name. Defaults to "air_backend".

    Returns:
        logging.Logger: The configured logger instance with stream handler and filter attached.
    """
    logger = logging.getLogger(name)
    if not logger.handlers:
        logger.setLevel(logging.INFO)
        handler = logging.StreamHandler(sys.stdout)
        handler.addFilter(RequestIdFilter())
        formatter = logging.Formatter(
            fmt="%(asctime)s [%(levelname)s] [%(request_id)s] %(name)s: %(message)s",
            datefmt="%Y-%m-%d %H:%M:%S",
        )
        handler.setFormatter(formatter)
        logger.addHandler(handler)
    return logger


logger: logging.Logger = setup_logger()
