---
schema_version: 3
description: Package pq is a Go PostgreSQL driver for database/sql.
description_source: https://pkg.go.dev/github.com/lib/pq
latest_known_version: v1.12.3
latest_known_version_source: https://proxy.golang.org/github.com/lib/pq/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/github.com/lib/pq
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
summary: "The lib/pq PostgreSQL driver uses Go’s TLS client for encrypted database connections. The configured client and server determine the negotiated algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/lib/pq
    title: lib/pq repository description
    published: null
    accessed: 2026-12-03
    quote: Go PostgreSQL driver for database/sql
    id: key-exchange-1
  - url: https://github.com/lib/pq
    title: lib/pq repository description
    published: null
    accessed: 2026-12-03
    quote: Go PostgreSQL driver for database/sql
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/lib/pq/v1.12.3/ssl.go
    title: lib/pq TLS transport
    published: null
    accessed: 2026-12-10
    quote: tls.Client
scopes:
  - id: tls
    label: TLS database client connection
    operation: tls
    plane: data
    applies_when: The application connects to PostgreSQL over TLS through lib/pq.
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
  - id: trace-2
    label: lib/pq TLS transport
    operation: tls
    plane: data
    applies_when: PostgreSQL connection with an sslmode that enables TLS.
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
        applies_when: PostgreSQL connection with an sslmode that enables TLS.
        feature: lib/pq TLS transport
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
        applies_when: PostgreSQL connection with an sslmode that enables TLS.
        feature: lib/pq TLS transport
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies: []
---

The lib/pq PostgreSQL driver uses Go’s TLS client for encrypted database connections. The configured client and server determine the negotiated algorithms.
