---
schema_version: 3
description: A client library for making HTTP requests from Ruby.
description_source: https://rubygems.org/api/v1/gems/httpx.json
latest_known_version: 1.10.0
latest_known_version_source: https://rubygems.org/api/v1/gems/httpx.json
latest_known_version_checked: 2026-12-21
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/httpx
id: "httpx"
name: httpx (Ruby gem)
kind: "package"
ecosystem: "rubygems"
vendor: "Tiago Cardoso"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/httpx.json"
      title: "RubyGems publisher metadata for httpx"
      published: null
      accessed: "2026-12-03"
      quote: "A client library for making HTTP requests from Ruby."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/httpx.json"
      title: "RubyGems publisher metadata for httpx"
      published: null
      accessed: "2026-12-03"
      quote: "A client library for making HTTP requests from Ruby."
summary: "HTTPX uses a Ruby OpenSSL socket for HTTPS. The client’s SSL context and server determine TLS negotiation."
last_verified: "2026-12-20"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/httpx.json
    title: RubyGems publisher metadata for httpx
    published: null
    accessed: 2026-12-03
    quote: A client library for making HTTP requests from Ruby.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/httpx.json
    title: RubyGems publisher metadata for httpx
    published: null
    accessed: 2026-12-03
    quote: A client library for making HTTP requests from Ruby.
    id: signatures-1
  - id: trace-provider-3
    url: https://gitlab.com/os85/httpx/-/raw/v1.9.5/lib/httpx/io/ssl.rb
    title: Ruby HTTPX TLS transport in 1.9.5
    published: null
    accessed: 2026-12-20
    quote: OpenSSL::SSL::SSLSocket.new(@io, @ctx)
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: The HTTPX client opens an HTTPS connection using Ruby OpenSSL.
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
  - id: trace-2
    label: Ruby HTTPX TLS transport
    operation: tls
    plane: data
    applies_when: HTTPS on the standard Ruby SSL socket.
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
        version_constraint: Ruby OpenSSL used by the cited HTTPX TLS adapter
        applies_when: HTTPS on the standard Ruby SSL socket.
        feature: Ruby HTTPX TLS transport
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
        version_constraint: Ruby OpenSSL used by the cited HTTPX TLS adapter
        applies_when: HTTPS on the standard Ruby SSL socket.
        feature: Ruby HTTPX TLS transport
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: rubygems/http-2
    constraint: ">= 1.3.1"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/httpx/versions/1.10.0.json
    basis: declared
---

HTTPX uses a Ruby OpenSSL socket for HTTPS. The client’s SSL context and server determine TLS negotiation.
