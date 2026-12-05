"""Core base schemas module.

Provides a unified CamelModel enforcing camelCase serialization for external API
contracts while maintaining seamless snake_case and camelCase compatibility in Python.
"""

from pydantic import BaseModel, ConfigDict
from pydantic.alias_generators import to_camel


class CamelModel(BaseModel):
    """Base Pydantic schema configured for camelCase JSON serialization and deserialization."""

    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,
        from_attributes=True,
    )
