---
schema_version: 3
description: psycopg2 - Python-PostgreSQL Database Adapter.
description_source: https://pypi.org/pypi/psycopg2-binary/json
latest_known_version: 2.9.13
latest_known_version_source: https://pypi.org/pypi/psycopg2-binary/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: PostgreSQL adapter whose bundled libpq connects to servers; TLS is provided by libpq/OpenSSL.
aliases: []
registry: pypi/psycopg2-binary
id: psycopg2-binary
name: psycopg2-binary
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
summary: PostgreSQL adapter whose bundled libpq connects to servers; TLS is provided by libpq/OpenSSL.
last_verified: 2026-12-09
confidence: unverified
dependencies: []
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/psycopg/psycopg2/master/doc/src/install.rst
    title: Psycopg 2 bundled database client
    published: null
    accessed: 2026-12-10
    quote: among which ``libpq`` and ``libssl``
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: PostgreSQL adapter whose bundled libpq connects to servers; TLS is provided by libpq/OpenSSL.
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
    label: Psycopg 2 bundled database client
    operation: tls
    plane: data
    applies_when: TLS database connections from a Psycopg 2 binary wheel.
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
        version_constraint: libpq and libssl bundled with the selected wheel
        applies_when: TLS database connections from a Psycopg 2 binary wheel.
        feature: Psycopg 2 bundled database client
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
        version_constraint: libpq and libssl bundled with the selected wheel
        applies_when: TLS database connections from a Psycopg 2 binary wheel.
        feature: Psycopg 2 bundled database client
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

PostgreSQL adapter whose bundled libpq connects to servers; TLS is provided by libpq/OpenSSL.
