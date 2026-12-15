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
  note: "The driver’s encryptPassword function uses RSA-OAEP with SHA-1. Its TLS connection inherits Go crypto/tls."
  sources:
    - url: "https://raw.githubusercontent.com/go-sql-driver/mysql/v1.11.0/auth_sha256.go"
      title: Go MySQL driver v1.11.0 RSA password encryption
      published: null
      accessed: "2026-12-15"
      quote: "encryptPassword encrypts the password using RSA-OAEP with SHA1 hash."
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
summary: "The driver uses RSA-OAEP for RSA password wrapping. Go handles TLS separately."
last_verified: "2026-12-15"
confidence: "primary"
headline_scope: database-auth
scope_sources:
  - url: https://raw.githubusercontent.com/go-sql-driver/mysql/v1.11.0/auth_sha256.go
    title: Go MySQL driver v1.11.0 RSA password encryption
    published: null
    accessed: 2026-12-15
    quote: "encryptPassword encrypts the password using RSA-OAEP with SHA1 hash."
    id: key-exchange-1
  - url: https://github.com/go-sql-driver/mysql
    title: go-sql-driver/mysql repository description
    published: null
    accessed: 2026-12-03
    quote: Go MySQL Driver is a MySQL driver for Go's (golang) database/sql package
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/go-sql-driver/mysql/v1.11.0/connector.go
    title: Go MySQL driver TLS transport
    published: null
    accessed: 2026-12-10
    quote: tls.Client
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
        note: The driver’s encryptPassword function uses RSA-OAEP with SHA-1. Its TLS connection inherits Go crypto/tls.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: Go MySQL driver TLS transport
    operation: tls
    plane: data
    applies_when: MySQL connection configured for TLS.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: go/crypto/tls
        version_constraint: Go crypto/tls from the selected toolchain
        applies_when: MySQL connection configured for TLS.
        feature: Go MySQL driver TLS transport
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: go/crypto/tls
        version_constraint: Go crypto/tls from the selected toolchain
        applies_when: MySQL connection configured for TLS.
        feature: Go MySQL driver TLS transport
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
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

The driver uses RSA-OAEP for RSA password wrapping. Go handles TLS separately.
