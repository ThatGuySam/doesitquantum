---
schema_version: 3
description: This section is empty.
description_source: https://pkg.go.dev/github.com/jinzhu/gorm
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
summary: "Check selected database driver for the effective algorithms."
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
