---
schema_version: 3
description: Package gorm is a full-featured, developer-friendly ORM for Golang.
description_source: https://pkg.go.dev/gorm.io/gorm
latest_known_version: v1.31.2
latest_known_version_source: https://proxy.golang.org/gorm.io/gorm/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/gorm.io/gorm
id: "gorm.io/gorm"
name: "gorm.io/gorm"
kind: "package"
ecosystem: "go"
vendor: "go-gorm"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from selected database driver."
  sources:
    - url: "https://github.com/go-gorm/gorm"
      title: "go-gorm/gorm repository description"
      published: null
      accessed: "2026-12-03"
      quote: "The fantastic ORM library for Golang, aims to be developer friendly"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from selected database driver."
  sources:
    - url: "https://github.com/go-gorm/gorm"
      title: "go-gorm/gorm repository description"
      published: null
      accessed: "2026-12-03"
      quote: "The fantastic ORM library for Golang, aims to be developer friendly"
summary: "Check selected database driver for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/go-gorm/gorm
    title: go-gorm/gorm repository description
    published: null
    accessed: '2026-12-03'
    quote: The fantastic ORM library for Golang, aims to be developer friendly
    id: key-exchange-1
  - url: https://github.com/go-gorm/gorm
    title: go-gorm/gorm repository description
    published: null
    accessed: '2026-12-03'
    quote: The fantastic ORM library for Golang, aims to be developer friendly
    id: signatures-1
scopes:
  - id: tls
    label: TLS database client connection
    operation: tls
    plane: data
    applies_when: Check selected database driver for the effective algorithms.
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
---

Check selected database driver for the effective algorithms.
