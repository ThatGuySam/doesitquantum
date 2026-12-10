---
schema_version: 3
description: A client library for making HTTP requests from Ruby.
description_source: https://rubygems.org/api/v1/gems/httpx.json
latest_known_version: 1.9.3
latest_known_version_source: https://rubygems.org/api/v1/gems/httpx.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/httpx
id: "httpx"
name: "httpx"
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
summary: "Check Ruby OpenSSL for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/httpx.json
    title: RubyGems publisher metadata for httpx
    published: null
    accessed: '2026-12-03'
    quote: A client library for making HTTP requests from Ruby.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/httpx.json
    title: RubyGems publisher metadata for httpx
    published: null
    accessed: '2026-12-03'
    quote: A client library for making HTTP requests from Ruby.
    id: signatures-1
scopes:
  - id: tls
    label: Outbound HTTPS client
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
  - target: rubygems/http-2
    constraint: ">= 1.3.1"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/httpx/versions/1.9.3.json
    basis: declared
---

Check Ruby OpenSSL for the effective algorithms.
