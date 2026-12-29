---
schema_version: 3
description: This Ruby library sends HTTP requests.
description_source: https://rubygems.org/api/v1/gems/http.json
latest_known_version: 6.0.7
latest_known_version_source: https://rubygems.org/api/v1/gems/http.json
latest_known_version_checked: 2026-12-23
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/http
id: "http"
name: http (Ruby gem)
kind: "package"
ecosystem: "rubygems"
vendor: "httprb"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/http.json"
      title: "RubyGems publisher metadata for http"
      published: null
      accessed: "2026-12-03"
      quote: "An easy-to-use client library for making requests from Ruby. It uses a simple method chaining system for building requests, similar to Python's"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/http.json"
      title: "RubyGems publisher metadata for http"
      published: null
      accessed: "2026-12-03"
      quote: "An easy-to-use client library for making requests from Ruby. It uses a simple method chaining system for building requests, similar to Python's"
summary: "The Ruby http gem uses a Ruby OpenSSL socket by default for HTTPS. The selected socket class and TLS settings determine the offered algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/http.json
    title: RubyGems publisher metadata for http
    published: null
    accessed: 2026-12-03
    quote: An easy-to-use client library for making requests from Ruby. It uses a simple method chaining system for building requests, similar to Python's
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/http.json
    title: RubyGems publisher metadata for http
    published: null
    accessed: 2026-12-03
    quote: An easy-to-use client library for making requests from Ruby. It uses a simple method chaining system for building requests, similar to Python's
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/httprb/http/v6.0.5/lib/http/options.rb
    title: HTTP.rb TLS transport
    published: null
    accessed: 2026-12-10
    quote: "@default_ssl_socket_class = OpenSSL::SSL::SSLSocket"
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: The Ruby http client connects to an HTTPS endpoint with its default SSL socket class.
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
    label: HTTP.rb TLS transport
    operation: tls
    plane: data
    applies_when: HTTPS using the default HTTP.rb TLS socket class.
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
        applies_when: HTTPS using the default HTTP.rb TLS socket class.
        feature: HTTP.rb TLS transport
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
        applies_when: HTTPS using the default HTTP.rb TLS socket class.
        feature: HTTP.rb TLS transport
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: rubygems/http-cookie
    constraint: ~> 1.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/http/versions/6.0.7.json
    basis: declared
  - target: rubygems/llhttp-ffi
    constraint: ~> 0.5.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/http/versions/6.0.7.json
    basis: declared
---

The Ruby http gem uses a Ruby OpenSSL socket by default for HTTPS. The selected socket class and TLS settings determine the offered algorithms.
