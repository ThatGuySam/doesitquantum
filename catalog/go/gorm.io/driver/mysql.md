---
schema_version: 3
description: NowFunc return now func.
description_source: https://pkg.go.dev/gorm.io/driver/mysql
latest_known_version: v1.6.0
latest_known_version_source: https://proxy.golang.org/gorm.io/driver/mysql/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/gorm.io/driver/mysql
id: "gorm.io/driver/mysql"
name: "gorm.io/driver/mysql"
kind: "package"
ecosystem: "go"
vendor: "go-gorm"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from go-sql-driver/mysql."
  sources:
    - url: "https://github.com/go-gorm/mysql"
      title: "go-gorm/mysql repository description"
      published: null
      accessed: "2026-12-03"
      quote: "GORM mysql driver"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from go-sql-driver/mysql."
  sources:
    - url: "https://github.com/go-gorm/mysql"
      title: "go-gorm/mysql repository description"
      published: null
      accessed: "2026-12-03"
      quote: "GORM mysql driver"
summary: "Check go-sql-driver/mysql for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/go-gorm/mysql
    title: go-gorm/mysql repository description
    published: null
    accessed: '2026-12-03'
    quote: GORM mysql driver
    id: key-exchange-1
  - url: https://github.com/go-gorm/mysql
    title: go-gorm/mysql repository description
    published: null
    accessed: '2026-12-03'
    quote: GORM mysql driver
    id: signatures-1
  - id: registry-1
    url: https://proxy.golang.org/gorm.io/driver/mysql/@v/v1.6.0.mod
    title: gorm.io/driver/mysql v1.6.0 registry dependency declaration
    quote: github.com/go-sql-driver/mysql v1.8.1
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: GORM MySQL driver TLS
    operation: tls
    plane: data
    applies_when: Check go-sql-driver/mysql for the effective algorithms.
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
        note: Inherits from go-sql-driver/mysql.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: mysql
        target: go/github.com/go-sql-driver/mysql
        version_constraint: v1.8.1
        applies_when: Check go-sql-driver/mysql for the effective algorithms.
        feature: Database connection driver
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The v1.6.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: go/github.com/go-sql-driver/mysql
    constraint: v1.8.1
    usage: runtime
    source: https://proxy.golang.org/gorm.io/driver/mysql/@v/v1.6.0.mod
    basis: declared
    relationship: context
    scope: MySQL driver. The driver's RSA password wrapping assessment is separate from Go crypto/tls negotiation.
  - target: go/gorm.io/gorm
    constraint: v1.30.0
    usage: runtime
    source: https://proxy.golang.org/gorm.io/driver/mysql/@v/v1.6.0.mod
    basis: declared
---

Check go-sql-driver/mysql for the effective algorithms.
