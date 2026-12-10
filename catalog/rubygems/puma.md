---
schema_version: 3
description: Puma is a simple, fast, multi-threaded, and highly parallel HTTP 1.1 server for Ruby/Rack applications.
description_source: https://rubygems.org/api/v1/gems/puma.json
latest_known_version: 8.2.0
latest_known_version_source: https://rubygems.org/api/v1/gems/puma.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/puma
id: "puma"
name: "puma"
kind: "package"
ecosystem: "rubygems"
vendor: "puma"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from MiniSSL and linked OpenSSL or platform TLS provider."
  sources:
    - url: "https://raw.githubusercontent.com/puma/puma/master/lib/puma/minissl.rb"
      title: "raw.githubusercontent.com · minissl.rb"
      published: null
      accessed: "2026-12-03"
      quote: "MiniSSL"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from MiniSSL and linked OpenSSL or platform TLS provider."
  sources:
    - url: "https://raw.githubusercontent.com/puma/puma/master/lib/puma/minissl.rb"
      title: "raw.githubusercontent.com · minissl.rb"
      published: null
      accessed: "2026-12-03"
      quote: "MiniSSL"
summary: "Check MiniSSL and linked OpenSSL or platform TLS provider for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/puma/puma/master/lib/puma/minissl.rb
    title: raw.githubusercontent.com · minissl.rb
    published: null
    accessed: '2026-12-03'
    quote: MiniSSL
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/puma/puma/master/lib/puma/minissl.rb
    title: raw.githubusercontent.com · minissl.rb
    published: null
    accessed: '2026-12-03'
    quote: MiniSSL
    id: signatures-1
scopes:
  - id: tls
    label: Rails HTTPS application server
    operation: tls
    plane: data
    applies_when: Check MiniSSL and linked OpenSSL or platform TLS provider for the effective algorithms.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: unknown
        note: Inherits from MiniSSL and linked OpenSSL or platform TLS provider.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: rubygems/nio4r
    constraint: ~> 2.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/puma/versions/8.2.0.json
    basis: declared
---

Check MiniSSL and linked OpenSSL or platform TLS provider for the effective algorithms.
