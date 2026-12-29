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
    usage: possible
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
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/sqlalchemy/alembic/rel_1_20_1/alembic/templates/generic/env.py
    title: Alembic 1.20.1 online migration template
    published: null
    accessed: 2026-12-10
    quote: connectable = engine_from_config(
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: The tool connects to databases through SQLAlchemy and its database drivers.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs: []
      - role: client
        capability: signatures
        status: unknown
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: Online migrations over a TLS-enabled database engine
    operation: tls
    plane: data
    applies_when: An online migration uses a configured SQLAlchemy PostgreSQL engine and Psycopg with TLS.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: pypi/sqlalchemy
        version_constraint: Alembic 1.20.1 online default template
        applies_when: An online migration uses a configured SQLAlchemy PostgreSQL engine and Psycopg with TLS.
        feature: Online migrations over a TLS-enabled database engine
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: pypi/sqlalchemy
        version_constraint: Alembic 1.20.1 online default template
        applies_when: An online migration uses a configured SQLAlchemy PostgreSQL engine and Psycopg with TLS.
        feature: Online migrations over a TLS-enabled database engine
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

The tool connects to databases through SQLAlchemy and its database drivers.
