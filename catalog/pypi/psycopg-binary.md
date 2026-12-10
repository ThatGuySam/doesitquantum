---
schema_version: 3
description: PostgreSQL database adapter for Python -- C optimisation distribution.
description_source: https://pypi.org/pypi/psycopg-binary/json
latest_known_version: 3.3.10
latest_known_version_source: https://pypi.org/pypi/psycopg-binary/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: C optimisation package for psycopg 3 bundling libpq, which opens PostgreSQL connections with TLS via OpenSSL.
aliases: []
registry: pypi/psycopg-binary
id: psycopg-binary
name: psycopg-binary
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
summary: C optimisation package for psycopg 3 bundling libpq, which opens PostgreSQL connections with TLS via OpenSSL.
last_verified: 2026-12-09
confidence: unverified
dependencies: []
scope_sources:
  - id: trace-provider-1
    url: https://www.psycopg.org/psycopg3/docs/basic/install.html
    title: Psycopg 3 bundled database client
    published: null
    accessed: 2026-12-10
    quote: Precompiled C extensions, packaged with client libraries.
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: C optimisation package for psycopg 3 bundling libpq, which opens PostgreSQL connections with TLS via OpenSSL.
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
    label: Psycopg 3 bundled database client
    operation: tls
    plane: data
    applies_when: TLS database connections using Psycopg 3’s binary wheel.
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
        target: tool/libpq
        version_constraint: libpq bundled with the selected wheel
        applies_when: TLS database connections using Psycopg 3’s binary wheel.
        feature: Psycopg 3 bundled database client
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
        target: tool/libpq
        version_constraint: libpq bundled with the selected wheel
        applies_when: TLS database connections using Psycopg 3’s binary wheel.
        feature: Psycopg 3 bundled database client
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

C optimisation package for psycopg 3 bundling libpq, which opens PostgreSQL connections with TLS via OpenSSL.
