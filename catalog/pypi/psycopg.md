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
---

Check libpq and its TLS provider for the effective algorithms.
