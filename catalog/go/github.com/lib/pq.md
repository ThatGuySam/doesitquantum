---
schema_version: 2
id: "github.com/lib/pq"
name: "github.com/lib/pq"
kind: "package"
ecosystem: "go"
vendor: "lib"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go crypto/tls."
  sources:
    - url: "https://github.com/lib/pq"
      title: "lib/pq repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go PostgreSQL driver for database/sql"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go crypto/tls."
  sources:
    - url: "https://github.com/lib/pq"
      title: "lib/pq repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go PostgreSQL driver for database/sql"
summary: "Check Go crypto/tls for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/lib/pq
    title: lib/pq repository description
    published: null
    accessed: '2026-12-03'
    quote: Go PostgreSQL driver for database/sql
    id: key-exchange-1
  - url: https://github.com/lib/pq
    title: lib/pq repository description
    published: null
    accessed: '2026-12-03'
    quote: Go PostgreSQL driver for database/sql
    id: signatures-1
scopes:
  - id: tls
    label: TLS database client connection
    operation: tls
    plane: data
    applies_when: Check Go crypto/tls for the effective algorithms.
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
        note: Inherits from Go crypto/tls.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check Go crypto/tls for the effective algorithms.
