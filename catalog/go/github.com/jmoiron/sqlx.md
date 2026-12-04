---
schema_version: 2
id: "github.com/jmoiron/sqlx"
name: "github.com/jmoiron/sqlx"
kind: "package"
ecosystem: "go"
vendor: "jmoiron"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from selected database/sql driver."
  sources:
    - url: "https://github.com/jmoiron/sqlx"
      title: "jmoiron/sqlx repository description"
      published: null
      accessed: "2026-12-03"
      quote: "general purpose extensions to golang's database/sql"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from selected database/sql driver."
  sources:
    - url: "https://github.com/jmoiron/sqlx"
      title: "jmoiron/sqlx repository description"
      published: null
      accessed: "2026-12-03"
      quote: "general purpose extensions to golang's database/sql"
summary: "Check selected database/sql driver for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/jmoiron/sqlx
    title: jmoiron/sqlx repository description
    published: null
    accessed: '2026-12-03'
    quote: general purpose extensions to golang's database/sql
    id: key-exchange-1
  - url: https://github.com/jmoiron/sqlx
    title: jmoiron/sqlx repository description
    published: null
    accessed: '2026-12-03'
    quote: general purpose extensions to golang's database/sql
    id: signatures-1
scopes:
  - id: tls
    label: TLS database client connection
    operation: tls
    plane: data
    applies_when: Check selected database/sql driver for the effective algorithms.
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
        note: Inherits from selected database/sql driver.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check selected database/sql driver for the effective algorithms.
