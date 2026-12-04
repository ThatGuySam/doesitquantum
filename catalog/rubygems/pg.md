---
schema_version: 2
id: "pg"
name: "pg"
kind: "package"
ecosystem: "rubygems"
vendor: "ged"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from libpq and its TLS provider."
  sources:
    - url: "https://rubygems.org/api/v1/gems/pg.json"
      title: "RubyGems publisher metadata for pg"
      published: null
      accessed: "2026-12-03"
      quote: "Pg is the Ruby interface to the PostgreSQL RDBMS. It works with PostgreSQL 10 and later."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from libpq and its TLS provider."
  sources:
    - url: "https://rubygems.org/api/v1/gems/pg.json"
      title: "RubyGems publisher metadata for pg"
      published: null
      accessed: "2026-12-03"
      quote: "Pg is the Ruby interface to the PostgreSQL RDBMS. It works with PostgreSQL 10 and later."
summary: "Check libpq and its TLS provider for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/pg.json
    title: RubyGems publisher metadata for pg
    published: null
    accessed: '2026-12-03'
    quote: Pg is the Ruby interface to the PostgreSQL RDBMS. It works with PostgreSQL 10 and later.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/pg.json
    title: RubyGems publisher metadata for pg
    published: null
    accessed: '2026-12-03'
    quote: Pg is the Ruby interface to the PostgreSQL RDBMS. It works with PostgreSQL 10 and later.
    id: signatures-1
scopes:
  - id: tls
    label: Database client TLS
    operation: tls
    plane: data
    applies_when: Check libpq and its TLS provider for the effective algorithms.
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
        note: Inherits from libpq and its TLS provider.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check libpq and its TLS provider for the effective algorithms.
