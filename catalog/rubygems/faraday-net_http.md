---
schema_version: 2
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
  note: "Inherits from net-http and Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/faraday-net_http.json"
      title: "RubyGems publisher metadata for faraday-net_http"
      published: null
      accessed: "2026-12-03"
      quote: "Faraday adapter for Net::HTTP"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from net-http and Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/faraday-net_http.json"
      title: "RubyGems publisher metadata for faraday-net_http"
      published: null
      accessed: "2026-12-03"
      quote: "Faraday adapter for Net::HTTP"
summary: "Check net-http and Ruby OpenSSL for the effective algorithms."
last_verified: "2026-12-03"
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
    applies_when: Check net-http and Ruby OpenSSL for the effective algorithms.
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
        applies_when: Check net-http and Ruby OpenSSL for the effective algorithms.
        feature: Ruby HTTP/TLS runtime adapter
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 3.5.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Check net-http and Ruby OpenSSL for the effective algorithms.
