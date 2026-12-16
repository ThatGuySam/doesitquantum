---
schema_version: 3
description: Simple low-level client for Redis 6+.
description_source: https://rubygems.org/api/v1/gems/redis-client.json
latest_known_version: 0.32.0
latest_known_version_source: https://rubygems.org/api/v1/gems/redis-client.json
latest_known_version_checked: 2026-12-13
status_changed: 2026-12-11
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
  status: pq-opt-in
  since_version: null
  algorithm: X25519MLKEM768
  note: Enable the Ruby connection's TLS with rediss:// or ssl, and use a Ruby OpenSSL build linked against OpenSSL 3.5+ with default groups. X25519MLKEM768 requires a TLS 1.3 Redis endpoint that accepts it.
  sources:
    - id: search-20261210-key-exchange-1
      url: https://raw.githubusercontent.com/redis-rb/redis-client/v0.32.0/lib/redis_client/ruby_connection.rb
      title: raw.githubusercontent.com · redis_client/ruby_connection.rb
      published: null
      accessed: 2026-12-16
      quote: socket = OpenSSL::SSL::SSLSocket.new(socket, @config.ssl_context)
    - id: search-20261210-key-exchange-2
      url: https://raw.githubusercontent.com/redis-rb/redis-client/v0.32.0/README.md
      title: raw.githubusercontent.com · v0.32.0/README.md
      published: null
      accessed: 2026-12-16
      quote: a `rediss://` scheme enables SSL
    - id: search-20261210-key-exchange-3
      url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/NEWS.md
      title: raw.githubusercontent.com · openssl-3.5.0/NEWS.md
      published: null
      accessed: 2026-12-11
      quote: The default TLS keyshares have been changed to offer X25519MLKEM768
  requires:
    - setting
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The Ruby socket path uses OpenSSL. The OpenSSL version actually linked, configured SSL context and Redis endpoint certificate chain are needed to determine the TLS signature.
  sources:
    - id: search-20261210-signatures-1
      url: https://raw.githubusercontent.com/redis-rb/redis-client/v0.32.0/lib/redis_client/ruby_connection.rb
      title: raw.githubusercontent.com · redis_client/ruby_connection.rb
      published: null
      accessed: 2026-12-16
      quote: socket = OpenSSL::SSL::SSLSocket.new(socket, @config.ssl_context)
    - id: search-20261210-signatures-2
      url: https://raw.githubusercontent.com/redis-rb/redis-client/v0.32.0/README.md
      title: raw.githubusercontent.com · v0.32.0/README.md
      published: null
      accessed: 2026-12-16
      quote: A configuration Hash passed to [`OpenSSL::SSL::SSLContext#set_params`]
summary: Ruby redis-client can negotiate hybrid key exchange over TLS with OpenSSL 3.5+ and a compatible Redis server. Use rediss:// or enable SSL.
last_verified: "2026-12-16"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/redis-client.json
    title: RubyGems publisher metadata for redis-client
    published: null
    accessed: 2026-12-03
    quote: Simple low-level client for Redis 6+
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/redis-client.json
    title: RubyGems publisher metadata for redis-client
    published: null
    accessed: 2026-12-03
    quote: Simple low-level client for Redis 6+
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/redis-rb/redis-client/v0.32.0/lib/redis_client/ruby_connection.rb
    title: redis-client Ruby TLS transport
    published: null
    accessed: 2026-12-16
    quote: OpenSSL::SSL::SSLSocket.new
scopes:
  - id: tls
    label: Database client TLS
    operation: tls
    plane: data
    applies_when: Ruby redis-client can negotiate hybrid key exchange over TLS with OpenSSL 3.5+ and a compatible Redis server. Use rediss:// or enable SSL.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Enable the Ruby connection's TLS with rediss:// or ssl, and use a Ruby OpenSSL build linked against OpenSSL 3.5+ with default groups. X25519MLKEM768 requires a TLS 1.3 Redis endpoint that accepts it.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - search-20261210-key-exchange-1
          - search-20261210-key-exchange-2
          - search-20261210-key-exchange-3
      - role: client
        capability: signatures
        status: unknown
        note: The Ruby socket path uses OpenSSL. The OpenSSL version actually linked, configured SSL context and Redis endpoint certificate chain are needed to determine the TLS signature.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-20261210-signatures-1
          - search-20261210-signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: redis-client Ruby TLS transport
    operation: tls
    plane: data
    applies_when: Redis connections configured for TLS and using the pure Ruby connection driver.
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
        target: rubygems/openssl
        version_constraint: Provider used by the cited implementation
        applies_when: Redis connections configured for TLS and using the pure Ruby connection driver.
        feature: redis-client Ruby TLS transport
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
        target: rubygems/openssl
        version_constraint: Provider used by the cited implementation
        applies_when: Redis connections configured for TLS and using the pure Ruby connection driver.
        feature: redis-client Ruby TLS transport
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: rubygems/connection_pool
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/redis-client/versions/0.32.0.json
    basis: declared
---

Ruby redis-client can negotiate hybrid key exchange over TLS with OpenSSL 3.5+ and a compatible Redis server. Use rediss:// or enable SSL.
