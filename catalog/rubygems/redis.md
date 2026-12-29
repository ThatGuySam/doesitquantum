---
schema_version: 3
description: A Ruby client that tries to match Redis' API one-to-one, while still providing an idiomatic interface.
description_source: https://rubygems.org/api/v1/gems/redis.json
latest_known_version: 6.1.1
latest_known_version_source: https://rubygems.org/api/v1/gems/redis.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/redis
id: "redis"
name: redis (Ruby gem)
kind: "package"
ecosystem: "rubygems"
vendor: "redis"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from redis-client and Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/redis.json"
      title: "RubyGems publisher metadata for redis"
      published: null
      accessed: "2026-12-03"
      quote: "A Ruby client that tries to match Redis' API one-to-one, while still providing an idiomatic interface."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from redis-client and Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/redis.json"
      title: "RubyGems publisher metadata for redis"
      published: null
      accessed: "2026-12-03"
      quote: "A Ruby client that tries to match Redis' API one-to-one, while still providing an idiomatic interface."
summary: "The redis gem depends on redis-client for database connections. For TLS, the client settings and Ruby OpenSSL provider determine the algorithms offered."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/redis.json
    title: RubyGems publisher metadata for redis
    published: null
    accessed: '2026-12-03'
    quote: A Ruby client that tries to match Redis' API one-to-one, while still providing an idiomatic interface.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/redis.json
    title: RubyGems publisher metadata for redis
    published: null
    accessed: '2026-12-03'
    quote: A Ruby client that tries to match Redis' API one-to-one, while still providing an idiomatic interface.
    id: signatures-1
  - id: registry-1
    url: https://rubygems.org/api/v2/rubygems/redis/versions/6.1.1.json
    title: redis 6.1.1 registry dependency declaration
    quote: '{"name":"redis-client","requirements":"= 0.31.0"}'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: Redis gem TLS connection
    operation: tls
    plane: data
    applies_when: The Ruby application opens a Redis connection with TLS enabled.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from redis-client and Ruby OpenSSL.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: redis-client
        target: rubygems/redis-client
        version_constraint: = 0.31.0
        applies_when: The redis gem calls redis-client to establish the TLS connection.
        feature: Underlying Redis client
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 6.1.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: rubygems/redis-client
    constraint: = 0.31.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/redis/versions/6.1.1.json
    basis: declared
---

The redis gem depends on redis-client for database connections. For TLS, the client settings and Ruby OpenSSL provider determine the algorithms offered.
