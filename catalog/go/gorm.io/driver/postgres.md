---
schema_version: 3
description: This driver connects GORM applications to PostgreSQL databases.
description_source: https://raw.githubusercontent.com/go-gorm/postgres/v1.6.3/README.md
latest_known_version: v1.6.3
latest_known_version_source: https://proxy.golang.org/gorm.io/driver/postgres/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/gorm.io/driver/postgres
id: "gorm.io/driver/postgres"
name: "gorm.io/driver/postgres"
kind: "package"
ecosystem: "go"
vendor: "go-gorm"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from pgx through database/sql."
  sources:
    - url: "https://github.com/go-gorm/postgres"
      title: "go-gorm/postgres repository description"
      published: null
      accessed: "2026-12-03"
      quote: "GORM PostgreSQL driver"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from pgx through database/sql."
  sources:
    - url: "https://github.com/go-gorm/postgres"
      title: "go-gorm/postgres repository description"
      published: null
      accessed: "2026-12-03"
      quote: "GORM PostgreSQL driver"
summary: "GORM’s PostgreSQL adapter depends on pgx. For connections through database/sql, the driver configuration and server determine TLS negotiation."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/go-gorm/postgres
    title: go-gorm/postgres repository description
    published: null
    accessed: '2026-12-03'
    quote: GORM PostgreSQL driver
    id: key-exchange-1
  - url: https://github.com/go-gorm/postgres
    title: go-gorm/postgres repository description
    published: null
    accessed: '2026-12-03'
    quote: GORM PostgreSQL driver
    id: signatures-1
  - id: registry-1
    url: https://proxy.golang.org/gorm.io/driver/postgres/@v/v1.6.3.mod
    title: gorm.io/driver/postgres v1.6.3 registry dependency declaration
    quote: github.com/jackc/pgx/v5 v5.10.0
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: GORM PostgreSQL driver TLS
    operation: tls
    plane: data
    applies_when: GORM opens a TLS connection to a PostgreSQL server.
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
        note: Inherits from pgx through database/sql.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: v5
        target: go/github.com/jackc/pgx/v5
        version_constraint: v5.10.0
        applies_when: The application uses pgx through database/sql for the PostgreSQL connection.
        feature: Database connection driver
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The v1.6.3 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: go/github.com/jackc/pgx/v5
    constraint: v5.10.0
    usage: runtime
    source: https://proxy.golang.org/gorm.io/driver/postgres/@v/v1.6.3.mod
    basis: declared
  - target: go/gorm.io/gorm
    constraint: v1.31.2
    usage: runtime
    source: https://proxy.golang.org/gorm.io/driver/postgres/@v/v1.6.3.mod
    basis: declared
---

GORM’s PostgreSQL adapter depends on pgx. For connections through database/sql, the driver configuration and server determine TLS negotiation.
