---
schema_version: 3
description: HTTP/REST API client library.
description_source: https://rubygems.org/api/v1/gems/faraday.json
latest_known_version: 2.17.0
latest_known_version_source: https://rubygems.org/api/v1/gems/faraday.json
latest_known_version_checked: 2026-12-30
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/faraday
id: "faraday"
name: "faraday"
kind: "package"
ecosystem: "rubygems"
vendor: "lostisland"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Faraday 2.17.0 defaults to the net_http adapter. Check the configured adapter and its TLS provider."
  sources:
    - url: "https://rubygems.org/api/v1/gems/faraday.json"
      title: "RubyGems publisher metadata for faraday"
      published: null
      accessed: "2026-12-03"
      quote: "HTTP/REST API client library."
    - url: https://raw.githubusercontent.com/lostisland/faraday/v2.17.0/lib/faraday.rb
      title: "Faraday 2.17.0 default adapter"
      published: null
      accessed: "2026-12-30"
      quote: "self.default_adapter = :net_http"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Faraday 2.17.0 defaults to the net_http adapter. Check the configured adapter and its TLS provider."
  sources:
    - url: "https://rubygems.org/api/v1/gems/faraday.json"
      title: "RubyGems publisher metadata for faraday"
      published: null
      accessed: "2026-12-03"
      quote: "HTTP/REST API client library."
    - url: https://raw.githubusercontent.com/lostisland/faraday/v2.17.0/lib/faraday.rb
      title: "Faraday 2.17.0 default adapter"
      published: null
      accessed: "2026-12-30"
      quote: "self.default_adapter = :net_http"
summary: "Faraday 2.17.0 defaults to the net_http adapter. The selected adapter and its TLS provider determine HTTPS negotiation."
last_verified: "2026-12-30"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/faraday.json
    title: RubyGems publisher metadata for faraday
    published: null
    accessed: '2026-12-03'
    quote: HTTP/REST API client library.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/faraday.json
    title: RubyGems publisher metadata for faraday
    published: null
    accessed: '2026-12-03'
    quote: HTTP/REST API client library.
    id: signatures-1
  - id: registry-1
    url: https://rubygems.org/api/v2/rubygems/faraday/versions/2.17.0.json
    title: faraday 2.17.0 registry dependency declaration
    quote: '{"name":"faraday-net_http","requirements":">= 2.0, < 3.6"}'
    published: null
    accessed: '2026-12-30'
scopes:
  - id: tls
    label: Faraday Net::HTTP adapter TLS
    operation: tls
    plane: data
    applies_when: The application sends an HTTPS request through Faraday’s net_http adapter.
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
        note: Inherits from configured Faraday adapter, usually net-http.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: faraday-net-http
        target: rubygems/faraday-net_http
        version_constraint: '>= 2.0, < 3.6'
        applies_when: The application keeps the default adapter or explicitly selects faraday-net_http.
        feature: Default HTTP adapter when selected
        source_refs:
          - registry-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 2.17.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: rubygems/faraday-net_http
    constraint: ">= 2.0, < 3.6"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/faraday/versions/2.17.0.json
    basis: declared
  - target: rubygems/json
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/faraday/versions/2.17.0.json
    basis: declared
  - target: rubygems/logger
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/faraday/versions/2.17.0.json
    basis: declared
---

Faraday 2.17.0 defaults to the net_http adapter. The selected adapter and its TLS provider determine HTTPS negotiation.
