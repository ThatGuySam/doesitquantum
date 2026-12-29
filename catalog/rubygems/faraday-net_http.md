---
schema_version: 3
description: Faraday adapter for Net::HTTP.
description_source: https://rubygems.org/api/v1/gems/faraday-net_http.json
latest_known_version: 3.5.0
latest_known_version_source: https://rubygems.org/api/v1/gems/faraday-net_http.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/faraday-net_http
id: "faraday-net_http"
name: "faraday-net_http"
kind: "package"
ecosystem: "rubygems"
vendor: "lostisland"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The adapter enables SSL on Net::HTTP for HTTPS requests. Check Ruby OpenSSL and the peer."
  sources:
    - url: "https://rubygems.org/api/v1/gems/faraday-net_http.json"
      title: "RubyGems publisher metadata for faraday-net_http"
      published: null
      accessed: "2026-12-03"
      quote: "Faraday adapter for Net::HTTP"
    - url: https://raw.githubusercontent.com/lostisland/faraday-net_http/v3.5.0/lib/faraday/adapter/net_http.rb
      title: "Faraday Net::HTTP adapter 3.5.0"
      published: null
      accessed: "2026-12-21"
      quote: "http.use_ssl = true if http.respond_to?(:use_ssl=)"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The adapter enables SSL on Net::HTTP for HTTPS requests. Check Ruby OpenSSL and the peer."
  sources:
    - url: "https://rubygems.org/api/v1/gems/faraday-net_http.json"
      title: "RubyGems publisher metadata for faraday-net_http"
      published: null
      accessed: "2026-12-03"
      quote: "Faraday adapter for Net::HTTP"
    - url: https://raw.githubusercontent.com/lostisland/faraday-net_http/v3.5.0/lib/faraday/adapter/net_http.rb
      title: "Faraday Net::HTTP adapter 3.5.0"
      published: null
      accessed: "2026-12-21"
      quote: "http.use_ssl = true if http.respond_to?(:use_ssl=)"
summary: "The faraday-net_http adapter enables SSL on Net::HTTP for HTTPS requests. Negotiation depends on Ruby OpenSSL and the server."
last_verified: "2026-12-21"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/faraday-net_http.json
    title: RubyGems publisher metadata for faraday-net_http
    published: null
    accessed: '2026-12-03'
    quote: Faraday adapter for Net::HTTP
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/faraday-net_http.json
    title: RubyGems publisher metadata for faraday-net_http
    published: null
    accessed: '2026-12-03'
    quote: Faraday adapter for Net::HTTP
    id: signatures-1
  - id: registry-1
    url: https://rubygems.org/api/v2/rubygems/faraday-net_http/versions/3.5.0.json
    title: faraday-net_http 3.5.0 registry dependency declaration
    quote: '{"name":"net-http","requirements":"~> 0.5"}'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: Faraday Net::HTTP adapter TLS
    operation: tls
    plane: data
    applies_when: Faraday sends an HTTPS request through its Net::HTTP adapter.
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
        note: Inherits from net-http and Ruby OpenSSL.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: net-http
        target: rubygems/net-http
        version_constraint: ~> 0.5
        applies_when: The adapter uses Net::HTTP with SSL enabled for the request.
        feature: Ruby HTTP/TLS runtime adapter
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 3.5.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: rubygems/net-http
    constraint: ~> 0.5
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/faraday-net_http/versions/3.5.0.json
    basis: declared
---

The faraday-net_http adapter enables SSL on Net::HTTP for HTTPS requests. Negotiation depends on Ruby OpenSSL and the server.
