---
schema_version: 3
description: PostgreSQL database adapter for Python.
description_source: https://pypi.org/pypi/psycopg/json
latest_known_version: 3.3.10
latest_known_version_source: https://pypi.org/pypi/psycopg/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/psycopg
id: "psycopg"
name: "psycopg"
kind: "package"
ecosystem: "pypi"
vendor: "psycopg"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from libpq and its TLS provider."
  sources:
    - url: "https://pypi.org/pypi/psycopg/json"
      title: "PyPI publisher metadata for psycopg"
      published: null
      accessed: "2026-12-03"
      quote: "PostgreSQL database adapter for Python"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from libpq and its TLS provider."
  sources:
    - url: "https://pypi.org/pypi/psycopg/json"
      title: "PyPI publisher metadata for psycopg"
      published: null
      accessed: "2026-12-03"
      quote: "PostgreSQL database adapter for Python"
summary: "Check libpq and its TLS provider for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/psycopg/json
    title: PyPI publisher metadata for psycopg
    published: null
    accessed: '2026-12-03'
    quote: PostgreSQL database adapter for Python
    id: key-exchange-1
  - url: https://pypi.org/pypi/psycopg/json
    title: PyPI publisher metadata for psycopg
    published: null
    accessed: '2026-12-03'
    quote: PostgreSQL database adapter for Python
    id: signatures-1
scopes:
  - id: tls
    label: MQTT or database client TLS
    operation: tls
    plane: data
    applies_when: Check libpq and its TLS provider for the effective algorithms.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from libpq and its TLS provider.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: pypi/anyio
    constraint: '>=4.0; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/ast-comments
    constraint: '>=1.1.2; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/black
    constraint: '>=26.1.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/codespell
    constraint: '>=2.2; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/cython-lint
    constraint: '>=0.21; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/dnspython
    constraint: '>=2.1; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/flake8
    constraint: '>=4.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/furo
    constraint: ==2025.12.19; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/isort
    constraint: '[colors]>=6.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/isort-psycopg
    constraint: '>=0.0.3; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/mypy
    constraint: '>=2.1.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/mypy
    constraint: '>=2.1.0; implementation_name != "pypy" and extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/pproxy
    constraint: '>=2.7; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/pre-commit
    constraint: '>=4.0.1; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/psycopg-binary
    constraint: ==3.3.10; implementation_name != "pypy" and extra == "binary"
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/psycopg-c
    constraint: ==3.3.10; implementation_name != "pypy" and extra == "c"
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/psycopg-pool
    constraint: ; extra == "pool"
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/pytest
    constraint: '>=6.2.5; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/pytest-cov
    constraint: '>=3.0; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/pytest-randomly
    constraint: '>=3.5; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/sphinx
    constraint: '>=9.1; extra == "docs"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/sphinx-autobuild
    constraint: '>=2025.8.25; extra == "docs"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/types-setuptools
    constraint: '>=57.4; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/types-shapely
    constraint: '>=2.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: '>=4.6; python_version < "3.13"'
    usage: runtime
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/tzdata
    constraint: ; sys_platform == "win32"
    usage: runtime
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
  - target: pypi/wheel
    constraint: '>=0.37; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.10/json
    basis: declared
---

Check libpq and its TLS provider for the effective algorithms.
