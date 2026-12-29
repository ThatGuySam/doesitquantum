---
schema_version: 3
description: PostgreSQL database adapter for Python.
description_source: https://pypi.org/pypi/psycopg/json
latest_known_version: 3.3.11
latest_known_version_source: https://pypi.org/pypi/psycopg/json
latest_known_version_checked: 2026-12-24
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
  status: unknown
  since_version: null
  algorithm: null
  note: Psycopg 3.3.10 offers system libpq and a binary extra with a bundled copy. The libpq/libssl version for the selected artifact, its group settings and the PostgreSQL server policy are needed.
  sources:
    - id: search-key-exchange-1
      url: https://raw.githubusercontent.com/psycopg/psycopg/3.3.10/docs/basic/install.rst
      title: Psycopg 3.3.10 installation guide
      published: null
      accessed: 2026-12-11
      quote: which packages its own copy of the ``libpq``.
    - id: search-key-exchange-2
      url: https://raw.githubusercontent.com/psycopg/psycopg/3.3.10/docs/basic/install.rst
      title: Psycopg 3.3.10 local installation
      published: null
      accessed: 2026-12-11
      quote: libraries (``libpq``, ``libssl``...)
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Psycopg can use system libpq/libssl or the binary extra. The chosen libssl build and the PostgreSQL peer certificate are needed to determine TLS authentication.
  sources:
    - id: search-signatures-1
      url: https://raw.githubusercontent.com/psycopg/psycopg/3.3.10/docs/basic/install.rst
      title: Psycopg 3.3.10 installation guide
      published: null
      accessed: 2026-12-11
      quote: which packages its own copy of the ``libpq``.
    - id: search-signatures-2
      url: https://raw.githubusercontent.com/psycopg/psycopg/3.3.10/docs/basic/install.rst
      title: Psycopg 3.3.10 local installation
      published: null
      accessed: 2026-12-11
      quote: libraries (``libpq``, ``libssl``...)
summary: Psycopg 3.3.10 can use system or bundled libpq. Post-quantum TLS depends on the linked libssl, connection settings and PostgreSQL server.
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/psycopg/json
    title: PyPI publisher metadata for psycopg
    published: null
    accessed: 2026-12-03
    quote: PostgreSQL database adapter for Python
    id: key-exchange-1
  - url: https://pypi.org/pypi/psycopg/json
    title: PyPI publisher metadata for psycopg
    published: null
    accessed: 2026-12-03
    quote: PostgreSQL database adapter for Python
    id: signatures-1
  - id: trace-provider-3
    url: https://www.psycopg.org/psycopg3/docs/basic/install.html
    title: Psycopg 3 local database client
    published: null
    accessed: 2026-12-10
    quote: Requires client libraries.
scopes:
  - id: tls
    label: MQTT or database client TLS
    operation: tls
    plane: data
    applies_when: Psycopg 3.3.10 can use system or bundled libpq. Post-quantum TLS depends on the linked libssl, connection settings and PostgreSQL server.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        source_refs:
          - search-key-exchange-1
          - search-key-exchange-2
        note: Psycopg 3.3.10 offers system libpq and a binary extra with a bundled copy. The libpq/libssl version for the selected artifact, its group settings and the PostgreSQL server policy are needed.
        status: unknown
      - role: client
        capability: signatures
        source_refs:
          - search-signatures-1
          - search-signatures-2
        note: Psycopg can use system libpq/libssl or the binary extra. The chosen libssl build and the PostgreSQL peer certificate are needed to determine TLS authentication.
        status: unknown
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: Psycopg 3 local database client
    operation: tls
    plane: data
    applies_when: TLS database connections using Psycopg 3’s local C or pure Python implementation.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: tool/libpq
        version_constraint: Installed TLS-enabled libpq
        applies_when: TLS database connections using Psycopg 3’s local C or pure Python implementation.
        feature: Psycopg 3 local database client
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: tool/libpq
        version_constraint: Installed TLS-enabled libpq
        applies_when: TLS database connections using Psycopg 3’s local C or pure Python implementation.
        feature: Psycopg 3 local database client
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: pypi/anyio
    constraint: '>=4.0; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
  - target: pypi/ast-comments
    constraint: '>=1.1.2; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
  - target: pypi/black
    constraint: '>=26.1.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
  - target: pypi/codespell
    constraint: '>=2.2; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
  - target: pypi/cython-lint
    constraint: '>=0.21; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
  - target: pypi/dnspython
    constraint: '>=2.1; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
  - target: pypi/flake8
    constraint: '>=4.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
  - target: pypi/furo
    constraint: ==2025.12.19; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
  - target: pypi/isort
    constraint: '[colors]>=6.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
  - target: pypi/isort-psycopg
    constraint: '>=0.0.3; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
  - target: pypi/mypy
    constraint: '>=2.1.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
  - target: pypi/mypy
    constraint: '>=2.1.0; implementation_name != "pypy" and extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
  - target: pypi/pproxy
    constraint: '>=2.7; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
  - target: pypi/pre-commit
    constraint: '>=4.0.1; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
  - target: pypi/psycopg-binary
    constraint: ==3.3.11; implementation_name != "pypy" and extra == "binary"
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
  - target: pypi/psycopg-c
    constraint: ==3.3.11; implementation_name != "pypy" and extra == "c"
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
  - target: pypi/psycopg-pool
    constraint: ; extra == "pool"
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
  - target: pypi/pytest
    constraint: '>=6.2.5; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: '>=3.0; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
  - target: pypi/pytest-randomly
    constraint: '>=3.5; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
  - target: pypi/sphinx
    constraint: '>=9.1; extra == "docs"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
  - target: pypi/sphinx-autobuild
    constraint: '>=2025.8.25; extra == "docs"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
  - target: pypi/types-setuptools
    constraint: '>=57.4; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
  - target: pypi/types-shapely
    constraint: '>=2.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
  - target: pypi/typing-extensions
    constraint: '>=4.6; python_version < "3.13"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
  - target: pypi/tzdata
    constraint: ; sys_platform == "win32"
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
  - target: pypi/wheel
    constraint: '>=0.37; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psycopg/3.3.11/json
    basis: declared
    phase: build
---

Psycopg 3.3.10 can use system or bundled libpq. Post-quantum TLS depends on the linked libssl, connection settings and PostgreSQL server.
