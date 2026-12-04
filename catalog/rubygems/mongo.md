---
schema_version: 2
id: "mongo"
name: "mongo"
kind: "package"
ecosystem: "rubygems"
vendor: "mongodb"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Ruby OpenSSL or configured client-side encryption backend."
  sources:
    - url: "https://rubygems.org/api/v1/gems/mongo.json"
      title: "RubyGems publisher metadata for mongo"
      published: null
      accessed: "2026-12-03"
      quote: "A pure-Ruby driver for connecting to, querying, and manipulating MongoDB databases. Officially developed and supported by MongoDB, with love for the Ruby"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/mongo.json"
      title: "RubyGems publisher metadata for mongo"
      published: null
      accessed: "2026-12-03"
      quote: "A pure-Ruby driver for connecting to, querying, and manipulating MongoDB databases. Officially developed and supported by MongoDB, with love for the Ruby"
summary: "Check Ruby OpenSSL or configured client-side encryption backend for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/mongo.json
    title: RubyGems publisher metadata for mongo
    published: null
    accessed: '2026-12-03'
    quote: A pure-Ruby driver for connecting to, querying, and manipulating MongoDB databases. Officially developed and supported by MongoDB, with love
      for the Ruby
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/mongo.json
    title: RubyGems publisher metadata for mongo
    published: null
    accessed: '2026-12-03'
    quote: A pure-Ruby driver for connecting to, querying, and manipulating MongoDB databases. Officially developed and supported by MongoDB, with love
      for the Ruby
    id: signatures-1
scopes:
  - id: tls
    label: Database client TLS
    operation: tls
    plane: data
    applies_when: Check Ruby OpenSSL or configured client-side encryption backend for the effective algorithms.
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
        note: Inherits from Ruby OpenSSL or configured client-side encryption backend.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check Ruby OpenSSL or configured client-side encryption backend for the effective algorithms.
