---
schema_version: 3
description: Python client for Redis database and key-value store.
description_source: https://pypi.org/pypi/redis/json
latest_known_version: 8.2.0
latest_known_version_source: https://pypi.org/pypi/redis/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/redis
id: "redis"
name: "redis"
kind: "package"
ecosystem: "pypi"
vendor: "redis"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The async client uses a Python SSL context for TLS. Its provider, peer and credentials decide which algorithms are used."
  sources:
    - url: "https://redis.readthedocs.io/en/stable/_modules/redis/asyncio/connection.html"
      title: "redis-py async connection source"
      published: null
      accessed: "2026-12-03"
      quote: "context = ssl.create_default_context()"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The async client uses a Python SSL context for TLS. Its provider, peer and credentials decide which algorithms are used."
  sources:
    - url: "https://redis.readthedocs.io/en/stable/_modules/redis/asyncio/connection.html"
      title: "redis-py async connection source"
      published: null
      accessed: "2026-12-03"
      quote: "context = ssl.create_default_context()"
summary: "Check Python ssl for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://redis.readthedocs.io/en/stable/_modules/redis/asyncio/connection.html
    title: redis-py async connection source
    published: null
    accessed: '2026-12-03'
    quote: context = ssl.create_default_context()
    id: key-exchange-1
  - url: https://redis.readthedocs.io/en/stable/_modules/redis/asyncio/connection.html
    title: redis-py async connection source
    published: null
    accessed: '2026-12-03'
    quote: context = ssl.create_default_context()
    id: signatures-1
scopes:
  - id: tls
    label: MQTT or database client TLS
    operation: tls
    plane: data
    applies_when: Check Python ssl for the effective algorithms.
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
        note: The async client uses a Python SSL context for TLS. Its provider, peer and credentials decide which algorithms are used.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check Python ssl for the effective algorithms.
