---
schema_version: 3
description: A HTTP client and server library.
description_source: https://rubygems.org/api/v1/gems/async-http.json
latest_known_version: 0.107.0
latest_known_version_source: https://rubygems.org/api/v1/gems/async-http.json
latest_known_version_checked: 2026-12-24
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
summary: "Async HTTP can use an IO::Endpoint SSL endpoint. The endpoint implementation and Ruby OpenSSL settings determine TLS negotiation."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/async-http.json
    title: RubyGems publisher metadata for async-http
    published: null
    accessed: 2026-12-03
    quote: A HTTP client and server library.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/async-http.json
    title: RubyGems publisher metadata for async-http
    published: null
    accessed: 2026-12-03
    quote: A HTTP client and server library.
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/socketry/async-http/main/lib/async/http/endpoint.rb
    title: Async HTTP secure endpoint
    published: null
    accessed: 2026-12-10
    quote: ::IO::Endpoint::SSLEndpoint.new(endpoint
scopes:
  - id: tls
    label: Async HTTP client or listener TLS
    operation: tls
    plane: data
    applies_when: An Async HTTP client or server establishes an HTTPS connection.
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
  - id: trace-2
    label: Async HTTP secure endpoint
    operation: tls
    plane: data
    applies_when: HTTPS through the upstream Async HTTP SSL endpoint.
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
        target: rubygems/io-endpoint
        version_constraint: Installed io-endpoint Ruby gem
        applies_when: HTTPS through the upstream Async HTTP SSL endpoint.
        feature: Async HTTP secure endpoint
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
        target: rubygems/io-endpoint
        version_constraint: Installed io-endpoint Ruby gem
        applies_when: HTTPS through the upstream Async HTTP SSL endpoint.
        feature: Async HTTP secure endpoint
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: rubygems/async
    constraint: ">= 2.35.1"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/async-http/versions/0.107.0.json
    basis: declared
  - target: rubygems/async-pool
    constraint: ~> 0.12
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/async-http/versions/0.107.0.json
    basis: declared
  - target: rubygems/io-endpoint
    constraint: ~> 0.18
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/async-http/versions/0.107.0.json
    basis: declared
  - target: rubygems/io-stream
    constraint: ~> 0.15
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/async-http/versions/0.107.0.json
    basis: declared
  - target: rubygems/protocol-http
    constraint: ~> 0.72
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/async-http/versions/0.107.0.json
    basis: declared
  - target: rubygems/protocol-http1
    constraint: ~> 0.43
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/async-http/versions/0.107.0.json
    basis: declared
  - target: rubygems/protocol-http2
    constraint: ~> 0.29
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/async-http/versions/0.107.0.json
    basis: declared
  - target: rubygems/protocol-url
    constraint: ~> 0.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/async-http/versions/0.107.0.json
    basis: declared
---

Async HTTP can use an IO::Endpoint SSL endpoint. The endpoint implementation and Ruby OpenSSL settings determine TLS negotiation.
