---
schema_version: 3
description: Database Abstraction Library.
description_source: https://pypi.org/pypi/sqlalchemy/json
latest_known_version: 2.1.10
latest_known_version_source: https://pypi.org/pypi/sqlalchemy/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: pypi/sqlalchemy
dependencies:
  - target: pypi/aiomysql
    constraint: ; extra == "aiomysql"
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/aioodbc
    constraint: ; extra == "aioodbc"
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/aiosqlite
    constraint: ; extra == "aiosqlite"
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/asyncmy
    constraint: '>=0.2.12; extra == "asyncmy"'
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/asyncpg
    constraint: ; extra == "postgresql-asyncpg"
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/cx-oracle
    constraint: '>=8; extra == "oracle-cxoracle"'
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/cymysql
    constraint: ; extra == "cymysql"
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/greenlet
    constraint: '>=1; extra == "asyncio"'
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/mariadb
    constraint: '!=1.1.10,!=1.1.2,!=1.1.5,>=1.0.1; extra == "mariadb-connector"'
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/mssql-python
    constraint: '>=1.9.0; extra == "mssql-python"'
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/mypy
    constraint: '>=2.4; extra == "mypy"'
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/mysql-connector-python
    constraint: ; extra == "mysql-connector"
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/mysqlclient
    constraint: '>=1.4.0; extra == "mysql"'
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/oracledb
    constraint: '>=2.0.1; extra == "oracle"'
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/oracledb
    constraint: '>=2.0.1; extra == "oracle-oracledb"'
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/pg8000
    constraint: '>=1.29.3; extra == "postgresql-pg8000"'
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/psycopg
    constraint: '!=3.1.15,>=3.0.7; extra == "postgresql"'
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/psycopg
    constraint: '!=3.1.15,>=3.0.7; extra == "postgresql-psycopg"'
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/psycopg
    constraint: '[binary]!=3.1.15,>=3.0.7; extra == "postgresql-psycopgbinary"'
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/psycopg2-binary
    constraint: ; extra == "postgresql-psycopg2binary"
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/psycopg2cffi
    constraint: ; extra == "postgresql-psycopg2cffi"
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/pymssql
    constraint: ; extra == "mssql-pymssql"
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/pymysql
    constraint: ; extra == "pymysql"
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/pyodbc
    constraint: ; extra == "mssql"
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/pyodbc
    constraint: ; extra == "mssql-pyodbc"
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/sqlalchemy
    constraint: '[asyncio]; extra == "aiomysql"'
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/sqlalchemy
    constraint: '[asyncio]; extra == "aioodbc"'
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/sqlalchemy
    constraint: '[asyncio]; extra == "aiosqlite"'
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/sqlalchemy
    constraint: '[asyncio]; extra == "asyncmy"'
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/sqlalchemy
    constraint: '[asyncio]; extra == "postgresql-asyncpg"'
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/sqlcipher3-binary
    constraint: ; extra == "sqlcipher"
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/types-greenlet
    constraint: '>=2; extra == "mypy"'
    usage: possible
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ">=4.6.0"
    usage: runtime
    source: https://pypi.org/pypi/sqlalchemy/2.1.10/json
    basis: declared
id: "sqlalchemy"
name: "sqlalchemy"
kind: "package"
ecosystem: "pypi"
vendor: "sqlalchemy"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/sqlalchemy/json"
      title: "PyPI publisher metadata for sqlalchemy"
      published: null
      accessed: "2026-12-03"
      quote: "Database Abstraction Library"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/sqlalchemy/json"
      title: "PyPI publisher metadata for sqlalchemy"
      published: null
      accessed: "2026-12-03"
      quote: "Database Abstraction Library"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-24"
confidence: "primary"
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/sqlalchemy/sqlalchemy/rel_2_1_10/lib/sqlalchemy/dialects/postgresql/psycopg.py
    title: SQLAlchemy 2.1.10 Psycopg dialect
    published: null
    accessed: 2026-12-24
    quote: ":dbapi: psycopg"
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: No public-key cryptography in the package’s documented role.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: PostgreSQL connections using Psycopg
    operation: tls
    plane: data
    applies_when: The application selects the postgresql+psycopg dialect and enables TLS.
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
        target: pypi/psycopg
        version_constraint: SQLAlchemy 2.1.10 postgresql+psycopg
        applies_when: The application selects the postgresql+psycopg dialect and enables TLS.
        feature: PostgreSQL connections using Psycopg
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
        target: pypi/psycopg
        version_constraint: SQLAlchemy 2.1.10 postgresql+psycopg
        applies_when: The application selects the postgresql+psycopg dialect and enables TLS.
        feature: PostgreSQL connections using Psycopg
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

No public-key cryptography in the package’s documented role.

SQLAlchemy 2.1.10 names [Psycopg as the database driver](https://raw.githubusercontent.com/sqlalchemy/sqlalchemy/rel_2_1_10/lib/sqlalchemy/dialects/postgresql/psycopg.py) for its postgresql+psycopg dialect.
