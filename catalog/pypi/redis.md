---
schema_version: 3
description: Python client for Redis database and key-value store.
description_source: https://pypi.org/pypi/redis/json
latest_known_version: 8.2.1
latest_known_version_source: https://pypi.org/pypi/redis/json
latest_known_version_checked: 2026-12-15
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/redis
id: "redis"
name: redis (Python package)
kind: "package"
ecosystem: "pypi"
vendor: "redis"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: Both redis-py 8.2.0 clients use a Python SSL context for TLS. The linked OpenSSL version and the Redis server's supported groups determine negotiation.
  sources:
    - id: search-key-exchange-1
      url: https://raw.githubusercontent.com/redis/redis-py/v8.2.0/redis/asyncio/connection.py
      title: redis-py 8.2.0 asynchronous TLS context
      published: null
      accessed: 2026-12-11
      quote: context = ssl.create_default_context()
    - id: search-key-exchange-2
      url: https://raw.githubusercontent.com/redis/redis-py/v8.2.0/redis/connection.py
      title: redis-py 8.2.0 synchronous TLS context
      published: null
      accessed: 2026-12-11
      quote: context = ssl.create_default_context()
    - id: search-key-exchange-3
      url: https://docs.python.org/3/library/ssl.html
      title: Python ssl module documentation
      published: null
      accessed: 2026-12-11
      quote: This module uses the OpenSSL library.
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Both redis-py 8.2.0 clients use Python SSL contexts for TLS. The linked OpenSSL build and the Redis server certificate and signature settings determine authentication.
  sources:
    - id: search-signatures-1
      url: https://raw.githubusercontent.com/redis/redis-py/v8.2.0/redis/asyncio/connection.py
      title: redis-py 8.2.0 asynchronous TLS context
      published: null
      accessed: 2026-12-11
      quote: context = ssl.create_default_context()
    - id: search-signatures-2
      url: https://raw.githubusercontent.com/redis/redis-py/v8.2.0/redis/connection.py
      title: redis-py 8.2.0 synchronous TLS context
      published: null
      accessed: 2026-12-11
      quote: context = ssl.create_default_context()
    - id: search-signatures-3
      url: https://docs.python.org/3/library/ssl.html
      title: Python ssl module documentation
      published: null
      accessed: 2026-12-11
      quote: This module uses the OpenSSL library.
summary: redis-py 8.2.0 uses Python SSL contexts for TLS. Post-quantum support depends on the linked OpenSSL build and Redis server.
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://redis.readthedocs.io/en/stable/_modules/redis/asyncio/connection.html
    title: redis-py async connection source
    published: null
    accessed: 2026-12-03
    quote: context = ssl.create_default_context()
    id: key-exchange-1
  - url: https://redis.readthedocs.io/en/stable/_modules/redis/asyncio/connection.html
    title: redis-py async connection source
    published: null
    accessed: 2026-12-03
    quote: context = ssl.create_default_context()
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/redis/redis-py/v8.2.0/redis/asyncio/connection.py
    title: redis-py asyncio SSL context
    published: null
    accessed: 2026-12-10
    quote: ssl.create_default_context
scopes:
  - id: tls
    label: MQTT or database client TLS
    operation: tls
    plane: data
    applies_when: redis-py 8.2.0 uses Python SSL contexts for TLS. Post-quantum support depends on the linked OpenSSL build and Redis server.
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
          - search-key-exchange-3
        note: Both redis-py 8.2.0 clients use a Python SSL context for TLS. The linked OpenSSL version and the Redis server's supported groups determine negotiation.
        status: unknown
      - role: client
        capability: signatures
        source_refs:
          - search-signatures-1
          - search-signatures-2
          - search-signatures-3
        note: Both redis-py 8.2.0 clients use Python SSL contexts for TLS. The linked OpenSSL build and the Redis server certificate and signature settings determine authentication.
        status: unknown
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: redis-py asyncio SSL context
    operation: tls
    plane: data
    applies_when: Async Redis connection configured to use TLS.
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
        target: runtime/python
        version_constraint: CPython ssl with the linked OpenSSL
        applies_when: Async Redis connection configured to use TLS.
        feature: redis-py asyncio SSL context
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
        target: runtime/python
        version_constraint: CPython ssl with the linked OpenSSL
        applies_when: Async Redis connection configured to use TLS.
        feature: redis-py asyncio SSL context
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: pypi/async-timeout
    constraint: '>=4.0.3; python_full_version < "3.11.3"'
    usage: possible
    source: https://pypi.org/pypi/redis/8.2.1/json
    basis: declared
  - target: pypi/cryptography
    constraint: '>=41.0.0; extra == "ocsp"'
    usage: possible
    source: https://pypi.org/pypi/redis/8.2.1/json
    basis: declared
  - target: pypi/hiredis
    constraint: '>=3.2.0; extra == "hiredis"'
    usage: possible
    source: https://pypi.org/pypi/redis/8.2.1/json
    basis: declared
  - target: pypi/opentelemetry-api
    constraint: '>=1.39.1; extra == "otel"'
    usage: possible
    source: https://pypi.org/pypi/redis/8.2.1/json
    basis: declared
  - target: pypi/opentelemetry-exporter-otlp-proto-http
    constraint: '>=1.39.1; extra == "otel"'
    usage: possible
    source: https://pypi.org/pypi/redis/8.2.1/json
    basis: declared
  - target: pypi/opentelemetry-sdk
    constraint: '>=1.39.1; extra == "otel"'
    usage: possible
    source: https://pypi.org/pypi/redis/8.2.1/json
    basis: declared
  - target: pypi/pybreaker
    constraint: '>=1.4.0; extra == "circuit-breaker"'
    usage: possible
    source: https://pypi.org/pypi/redis/8.2.1/json
    basis: declared
  - target: pypi/pyjwt
    constraint: '>=2.15.1; extra == "jwt"'
    usage: possible
    source: https://pypi.org/pypi/redis/8.2.1/json
    basis: declared
  - target: pypi/pyopenssl
    constraint: '>=23.2.0; extra == "ocsp"'
    usage: possible
    source: https://pypi.org/pypi/redis/8.2.1/json
    basis: declared
  - target: pypi/requests
    constraint: '>=2.31.0; extra == "ocsp"'
    usage: possible
    source: https://pypi.org/pypi/redis/8.2.1/json
    basis: declared
  - target: pypi/xxhash
    constraint: ~=3.6.0; extra == "xxhash"
    usage: possible
    source: https://pypi.org/pypi/redis/8.2.1/json
    basis: declared
---

redis-py 8.2.0 uses Python SSL contexts for TLS. Post-quantum support depends on the linked OpenSSL build and Redis server.
