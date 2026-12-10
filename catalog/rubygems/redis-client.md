---
schema_version: 3
description: Simple low-level client for Redis 6+.
description_source: https://rubygems.org/api/v1/gems/redis-client.json
latest_known_version: 0.31.0
latest_known_version_source: https://rubygems.org/api/v1/gems/redis-client.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/redis-client
id: "redis-client"
name: "redis-client"
kind: "package"
ecosystem: "rubygems"
vendor: "redis-rb"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/redis-client.json"
      title: "RubyGems publisher metadata for redis-client"
      published: null
      accessed: "2026-12-03"
      quote: "Simple low-level client for Redis 6+"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/redis-client.json"
      title: "RubyGems publisher metadata for redis-client"
      published: null
      accessed: "2026-12-03"
      quote: "Simple low-level client for Redis 6+"
summary: "Check Ruby OpenSSL for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/redis-client.json
    title: RubyGems publisher metadata for redis-client
    published: null
    accessed: '2026-12-03'
    quote: Simple low-level client for Redis 6+
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/redis-client.json
    title: RubyGems publisher metadata for redis-client
    published: null
    accessed: '2026-12-03'
    quote: Simple low-level client for Redis 6+
    id: signatures-1
scopes:
  - id: tls
    label: Database client TLS
    operation: tls
    plane: data
    applies_when: Check Ruby OpenSSL for the effective algorithms.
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
        note: Inherits from Ruby OpenSSL.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: rubygems/connection_pool
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/redis-client/versions/0.31.0.json
    basis: declared
---

Check Ruby OpenSSL for the effective algorithms.
