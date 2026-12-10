---
schema_version: 3
description: This repository holds supplementary Go networking packages.
description_source: https://pkg.go.dev/golang.org/x/net
latest_known_version: v0.65.0
latest_known_version_source: https://proxy.golang.org/golang.org/x/net/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/golang.org/x/net
id: "golang.org/x/net"
name: "golang.org/x/net"
kind: "package"
ecosystem: "go"
vendor: "Go project"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go crypto/tls in HTTP/2 and other network packages."
  sources:
    - url: "https://github.com/golang/net"
      title: "golang/net repository description"
      published: null
      accessed: "2026-12-03"
      quote: "[mirror] Go supplementary network libraries"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go crypto/tls in HTTP/2 and other network packages."
  sources:
    - url: "https://github.com/golang/net"
      title: "golang/net repository description"
      published: null
      accessed: "2026-12-03"
      quote: "[mirror] Go supplementary network libraries"
summary: "Check Go crypto/tls in HTTP/2 and other network packages for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/golang/net
    title: golang/net repository description
    published: null
    accessed: '2026-12-03'
    quote: '[mirror] Go supplementary network libraries'
    id: key-exchange-1
  - url: https://github.com/golang/net
    title: golang/net repository description
    published: null
    accessed: '2026-12-03'
    quote: '[mirror] Go supplementary network libraries'
    id: signatures-1
scopes:
  - id: tls
    label: HTTP/2 or WebSocket TLS endpoints
    operation: tls
    plane: data
    applies_when: Check Go crypto/tls in HTTP/2 and other network packages for the effective algorithms.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Go crypto/tls in HTTP/2 and other network packages.
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: unknown
        note: Inherits from Go crypto/tls in HTTP/2 and other network packages.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: go/golang.org/x/crypto
    constraint: v0.61.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/net/@v/v0.65.0.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.51.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/net/@v/v0.65.0.mod
    basis: declared
  - target: go/golang.org/x/term
    constraint: v0.49.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/net/@v/v0.65.0.mod
    basis: declared
  - target: go/golang.org/x/text
    constraint: v0.45.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/net/@v/v0.65.0.mod
    basis: declared
---

Check Go crypto/tls in HTTP/2 and other network packages for the effective algorithms.
