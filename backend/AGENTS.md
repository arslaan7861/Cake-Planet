# Workspace Agent Index & Reference

Project standards, procedural runbooks, and developer workflows are modularly organized across the `.agents/` directory:

## Rules (`.agents/rules/`)
- [`token-efficiency.md`](./rules/token-efficiency.md): Concise responses, targeted replacements, and lean token consumption.
- [`architecture.md`](./rules/architecture.md): Vertical-slice routing (`app/api/routers/<feature>/<version>/`), `schemas.py`, `services/`, and `app/lifespan.py`.
- [`error-contract.md`](./rules/error-contract.md): Unified JSON error contract with dot-notation normalized paths (`assignments.0.title`).
- [`docstrings.md`](./rules/docstrings.md): Mandatory Google Python Style docstring specification.
- [`database.md`](./rules/database.md): Async SQLAlchemy (`asyncpg`), isolated `Depends(get_db)` sessions, and Alembic migrations.
- [`redis-caching.md`](./rules/redis-caching.md): Namespace key naming, mandatory TTLs, cache invalidation, and `Depends(get_cache_service)`.

## Skills (`.agents/skills/`)
- [`add-feature-slice`](./skills/add-feature-slice/SKILL.md): Runbook for creating a new vertical-slice feature router.
- [`db-migration`](./skills/db-migration/SKILL.md): Runbook for ORM model changes and Alembic migrations.
- [`redis-caching`](./skills/redis-caching/SKILL.md): Runbook for Cache-Aside pattern implementation.

## Workflows (`.agents/workflows/`)
- [`dev-workflow.md`](./workflows/dev-workflow.md): Commands for starting Postgres, Redis, and FastAPI dev server.
- [`test-and-verify.md`](./workflows/test-and-verify.md): Automated syntax compilation and endpoint validation checks.
