---
schema_version: 3
description: Package mysql provides a MySQL driver for Go's database/sql package.
description_source: https://pkg.go.dev/github.com/go-sql-driver/mysql
latest_known_version: v1.11.0
latest_known_version_source: https://proxy.golang.org/github.com/go-sql-driver/mysql/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: go/github.com/go-sql-driver/mysql
id: "github.com/go-sql-driver/mysql"
name: "github.com/go-sql-driver/mysql"
kind: "package"
ecosystem: "go"
vendor: "go-sql-driver"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "This applies to the driver’s RSA password wrapping. Its TLS connection inherits Go crypto/tls."
  sources:
    - url: "https://raw.githubusercontent.com/go-sql-driver/mysql/master/auth.go"
      title: "raw.githubusercontent.com · auth.go"
      published: null
      accessed: "2026-12-03"
      quote: "RegisterServerPubKey registers a server RSA public key"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go crypto/tls for server certificates."
  sources:
    - url: "https://github.com/go-sql-driver/mysql"
      title: "go-sql-driver/mysql repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go MySQL Driver is a MySQL driver for Go's (golang) database/sql package"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: database-auth
scope_sources:
  - url: https://raw.githubusercontent.com/go-sql-driver/mysql/master/auth.go
    title: raw.githubusercontent.com · auth.go
    published: null
    accessed: '2026-12-03'
    quote: RegisterServerPubKey registers a server RSA public key
    id: key-exchange-1
  - url: https://github.com/go-sql-driver/mysql
    title: go-sql-driver/mysql repository description
    published: null
    accessed: '2026-12-03'
    quote: Go MySQL Driver is a MySQL driver for Go's (golang) database/sql package
    id: signatures-1
scopes:
  - id: database-auth
    label: MySQL RSA authentication path
    operation: database-auth
    plane: data
    applies_when: The driver’s RSA public-key password authentication path, separate from the TLS connection.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: not-pq
        note: This applies to the driver’s RSA password wrapping. Its TLS connection inherits Go crypto/tls.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: go/filippo.io/edwards25519
    constraint: v1.2.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-sql-driver/mysql/@v/v1.11.0.mod
    basis: declared
  - target: go/github.com/klauspost/compress
    constraint: v1.19.2
    usage: runtime
    source: https://proxy.golang.org/github.com/go-sql-driver/mysql/@v/v1.11.0.mod
    basis: declared
---

Review the package’s key exchange and signature paths where it is used.
