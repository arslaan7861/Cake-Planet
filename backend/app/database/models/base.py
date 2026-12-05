"""SQLAlchemy declarative base model definition.

All ORM database models inherit from this Base class to register
table metadata with SQLAlchemy and Alembic.
"""

from sqlalchemy.orm import declarative_base

# Base declarative class for all SQLAlchemy ORM models
Base = declarative_base()
