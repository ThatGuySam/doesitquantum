---
schema_version: 3
description: Snowflake DB driver for Python.
description_source: https://pypi.org/pypi/snowflake-connector-python/json
latest_known_version: 5.2.0
latest_known_version_source: https://pypi.org/pypi/snowflake-connector-python/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/snowflake-connector-python
id: "snowflake-connector-python"
name: "snowflake-connector-python"
kind: "package"
ecosystem: "pypi"
vendor: "snowflakedb"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from vendored HTTP transport and Python ssl."
  sources:
    - url: "https://pypi.org/pypi/snowflake-connector-python/json"
      title: "PyPI publisher metadata for snowflake-connector-python"
      published: null
      accessed: "2026-12-03"
      quote: "Snowflake DB driver for Python"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from TLS backend and RSA key-pair authentication when configured."
  sources:
    - url: "https://pypi.org/pypi/snowflake-connector-python/json"
      title: "PyPI publisher metadata for snowflake-connector-python"
      published: null
      accessed: "2026-12-03"
      quote: "Snowflake DB driver for Python"
summary: "Check vendored HTTP transport and Python ssl for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/snowflake-connector-python/json
    title: PyPI publisher metadata for snowflake-connector-python
    published: null
    accessed: '2026-12-03'
    quote: Snowflake DB driver for Python
    id: key-exchange-1
  - url: https://pypi.org/pypi/snowflake-connector-python/json
    title: PyPI publisher metadata for snowflake-connector-python
    published: null
    accessed: '2026-12-03'
    quote: Snowflake DB driver for Python
    id: signatures-1
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: Check vendored HTTP transport and Python ssl for the effective algorithms.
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
        note: Inherits from vendored HTTP transport and Python ssl.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check vendored HTTP transport and Python ssl for the effective algorithms.
