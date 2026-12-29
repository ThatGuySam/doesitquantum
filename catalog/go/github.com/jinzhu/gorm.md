---
schema_version: 3
description: GORM v1 lets Go applications query and save database records.
description_source: https://raw.githubusercontent.com/jinzhu/gorm/v1.9.16/main.go
latest_known_version: v1.9.16
latest_known_version_source: https://proxy.golang.org/github.com/jinzhu/gorm/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/github.com/jinzhu/gorm
id: "github.com/jinzhu/gorm"
name: "github.com/jinzhu/gorm"
kind: "package"
ecosystem: "go"
vendor: "jinzhu"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from selected database driver."
  sources:
    - url: "https://github.com/jinzhu/gorm"
      title: "jinzhu/gorm repository description"
      published: null
      accessed: "2026-12-03"
      quote: "GORM V1, V2 moved to https://github.com/go-gorm/gorm"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from selected database driver."
  sources:
    - url: "https://github.com/jinzhu/gorm"
      title: "jinzhu/gorm repository description"
      published: null
      accessed: "2026-12-03"
      quote: "GORM V1, V2 moved to https://github.com/go-gorm/gorm"
summary: "GORM v1 delegates database connections to the selected driver. TLS support and settings depend on that driver."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/jinzhu/gorm
    title: jinzhu/gorm repository description
    published: null
    accessed: '2026-12-03'
    quote: GORM V1, V2 moved to https://github.com/go-gorm/gorm
    id: key-exchange-1
  - url: https://github.com/jinzhu/gorm
    title: jinzhu/gorm repository description
    published: null
    accessed: '2026-12-03'
    quote: GORM V1, V2 moved to https://github.com/go-gorm/gorm
    id: signatures-1
scopes:
  - id: tls
    label: TLS database client connection
    operation: tls
    plane: data
    applies_when: The Go application opens a TLS database connection through a GORM v1 driver.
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
        note: Inherits from selected database driver.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: go/github.com/denisenkom/go-mssqldb
    constraint: v0.0.0-20191124224453-732737034ffd
    usage: runtime
    source: https://proxy.golang.org/github.com/jinzhu/gorm/@v/v1.9.16.mod
    basis: declared
  - target: go/github.com/erikstmartin/go-testdb
    constraint: v0.0.0-20160219214506-8d10e4a1bae5
    usage: runtime
    source: https://proxy.golang.org/github.com/jinzhu/gorm/@v/v1.9.16.mod
    basis: declared
  - target: go/github.com/go-sql-driver/mysql
    constraint: v1.5.0
    usage: runtime
    source: https://proxy.golang.org/github.com/jinzhu/gorm/@v/v1.9.16.mod
    basis: declared
  - target: go/github.com/jinzhu/inflection
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/jinzhu/gorm/@v/v1.9.16.mod
    basis: declared
  - target: go/github.com/jinzhu/now
    constraint: v1.0.1
    usage: runtime
    source: https://proxy.golang.org/github.com/jinzhu/gorm/@v/v1.9.16.mod
    basis: declared
  - target: go/github.com/lib/pq
    constraint: v1.1.1
    usage: runtime
    source: https://proxy.golang.org/github.com/jinzhu/gorm/@v/v1.9.16.mod
    basis: declared
  - target: go/github.com/mattn/go-sqlite3
    constraint: v1.14.0
    usage: runtime
    source: https://proxy.golang.org/github.com/jinzhu/gorm/@v/v1.9.16.mod
    basis: declared
---

GORM v1 delegates database connections to the selected driver. TLS support and settings depend on that driver.
