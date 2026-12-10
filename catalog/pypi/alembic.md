---
schema_version: 3
description: A database migration tool for SQLAlchemy.
description_source: https://pypi.org/pypi/alembic/json
latest_known_version: 1.20.1
latest_known_version_source: https://pypi.org/pypi/alembic/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The tool connects to databases through SQLAlchemy and its database drivers.
aliases: []
registry: pypi/alembic
id: alembic
name: alembic
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The tool connects to databases through SQLAlchemy and its database drivers.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/sqlalchemy/alembic/
dependencies:
  - target: pypi/mako
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/alembic/1.20.1/json
    basis: declared
  - target: pypi/sqlalchemy
    constraint: ">=2.0"
    usage: runtime
    source: https://pypi.org/pypi/alembic/1.20.1/json
    basis: declared
  - target: pypi/tomli
    constraint: ; python_version < "3.11"
    usage: runtime
    source: https://pypi.org/pypi/alembic/1.20.1/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ">=4.12"
    usage: runtime
    source: https://pypi.org/pypi/alembic/1.20.1/json
    basis: declared
  - target: pypi/tzdata
    constraint: ; extra == "tz"
    usage: possible
    source: https://pypi.org/pypi/alembic/1.20.1/json
    basis: declared
---

The tool connects to databases through SQLAlchemy and its database drivers.
