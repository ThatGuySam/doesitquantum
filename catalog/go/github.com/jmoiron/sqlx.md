---
schema_version: 3
description: Package sqlx provides general purpose extensions to database/sql.
description_source: https://pkg.go.dev/github.com/jmoiron/sqlx
latest_known_version: v1.4.0
latest_known_version_source: https://proxy.golang.org/github.com/jmoiron/sqlx/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/github.com/jmoiron/sqlx
id: "github.com/jmoiron/sqlx"
name: "github.com/jmoiron/sqlx"
kind: "package"
ecosystem: "go"
vendor: "jmoiron"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: sqlx v1.4.0 wraps database/sql and leaves its underlying interfaces intact. The selected database driver, TLS configuration and server are needed to determine key exchange.
  sources:
    - id: search-20261210-key-exchange-1
      url: https://raw.githubusercontent.com/jmoiron/sqlx/v1.4.0/README.md
      title: raw.githubusercontent.com · v1.4.0/README.md
      published: null
      accessed: 2026-12-11
      quote: all leave the underlying interfaces untouched
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: sqlx v1.4.0 leaves the database/sql interfaces intact. The selected driver's TLS backend and the database server certificate chain are needed to determine the handshake signatures.
  sources:
    - id: search-20261210-signatures-1
      url: https://raw.githubusercontent.com/jmoiron/sqlx/v1.4.0/README.md
      title: raw.githubusercontent.com · v1.4.0/README.md
      published: null
      accessed: 2026-12-11
      quote: all leave the underlying interfaces untouched
summary: Go sqlx v1.4.0 delegates TLS to the database driver. Hybrid exchange and post-quantum authentication depend on the driver, TLS backend and database server.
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
    applies_when: Go sqlx v1.4.0 delegates TLS to the database driver. Hybrid exchange and post-quantum authentication depend on the driver, TLS backend and database server.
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
        note: sqlx v1.4.0 wraps database/sql and leaves its underlying interfaces intact. The selected database driver, TLS configuration and server are needed to determine key exchange.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-20261210-key-exchange-1
      - role: client
        capability: signatures
        status: unknown
        note: sqlx v1.4.0 leaves the database/sql interfaces intact. The selected driver's TLS backend and the database server certificate chain are needed to determine the handshake signatures.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-20261210-signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: go/github.com/go-sql-driver/mysql
    constraint: v1.8.1
    usage: runtime
    source: https://proxy.golang.org/github.com/jmoiron/sqlx/@v/v1.4.0.mod
    basis: declared
  - target: go/github.com/lib/pq
    constraint: v1.10.9
    usage: runtime
    source: https://proxy.golang.org/github.com/jmoiron/sqlx/@v/v1.4.0.mod
    basis: declared
  - target: go/github.com/mattn/go-sqlite3
    constraint: v1.14.22
    usage: runtime
    source: https://proxy.golang.org/github.com/jmoiron/sqlx/@v/v1.4.0.mod
    basis: declared
---

Go sqlx v1.4.0 delegates TLS to the database driver. Hybrid exchange and post-quantum authentication depend on the driver, TLS backend and database server.
