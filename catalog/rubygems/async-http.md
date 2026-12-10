---
schema_version: 3
description: A HTTP client and server library.
description_source: https://rubygems.org/api/v1/gems/async-http.json
latest_known_version: 0.105.0
latest_known_version_source: https://rubygems.org/api/v1/gems/async-http.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/async-http
id: "async-http"
name: "async-http"
kind: "package"
ecosystem: "rubygems"
vendor: "socketry"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from async-io or io-endpoint and Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/async-http.json"
      title: "RubyGems publisher metadata for async-http"
      published: null
      accessed: "2026-12-03"
      quote: "A HTTP client and server library."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from async-io or io-endpoint and Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/async-http.json"
      title: "RubyGems publisher metadata for async-http"
      published: null
      accessed: "2026-12-03"
      quote: "A HTTP client and server library."
summary: "Check async-io or io-endpoint and Ruby OpenSSL for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/async-http.json
    title: RubyGems publisher metadata for async-http
    published: null
    accessed: '2026-12-03'
    quote: A HTTP client and server library.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/async-http.json
    title: RubyGems publisher metadata for async-http
    published: null
    accessed: '2026-12-03'
    quote: A HTTP client and server library.
    id: signatures-1
scopes:
  - id: tls
    label: Async HTTP client or listener TLS
    operation: tls
    plane: data
    applies_when: Check async-io or io-endpoint and Ruby OpenSSL for the effective algorithms.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from async-io or io-endpoint and Ruby OpenSSL.
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: unknown
        note: Inherits from async-io or io-endpoint and Ruby OpenSSL.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: rubygems/async
    constraint: ">= 2.35.1"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/async-http/versions/0.105.0.json
    basis: declared
  - target: rubygems/async-pool
    constraint: ~> 0.12
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/async-http/versions/0.105.0.json
    basis: declared
  - target: rubygems/io-endpoint
    constraint: ~> 0.18
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/async-http/versions/0.105.0.json
    basis: declared
  - target: rubygems/io-stream
    constraint: ~> 0.14
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/async-http/versions/0.105.0.json
    basis: declared
  - target: rubygems/protocol-http
    constraint: ~> 0.72
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/async-http/versions/0.105.0.json
    basis: declared
  - target: rubygems/protocol-http1
    constraint: ~> 0.41
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/async-http/versions/0.105.0.json
    basis: declared
  - target: rubygems/protocol-http2
    constraint: ~> 0.28
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/async-http/versions/0.105.0.json
    basis: declared
  - target: rubygems/protocol-url
    constraint: ~> 0.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/async-http/versions/0.105.0.json
    basis: declared
---

Check async-io or io-endpoint and Ruby OpenSSL for the effective algorithms.
