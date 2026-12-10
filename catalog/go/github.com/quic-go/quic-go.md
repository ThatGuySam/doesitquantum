---
schema_version: 3
description: Quic-go is an implementation of the QUIC protocol (RFC 9000, RFC 9001, RFC 9002) in Go.
description_source: https://pkg.go.dev/github.com/quic-go/quic-go
latest_known_version: v0.66.0
latest_known_version_source: https://proxy.golang.org/github.com/quic-go/quic-go/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/github.com/quic-go/quic-go
id: "github.com/quic-go/quic-go"
name: "github.com/quic-go/quic-go"
kind: "package"
ecosystem: "go"
vendor: "quic-go"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go crypto/tls for QUIC."
  sources:
    - url: "https://github.com/quic-go/quic-go"
      title: "quic-go/quic-go repository description"
      published: null
      accessed: "2026-12-03"
      quote: "A production-ready QUIC implementation in pure Go"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go crypto/tls for QUIC."
  sources:
    - url: "https://github.com/quic-go/quic-go"
      title: "quic-go/quic-go repository description"
      published: null
      accessed: "2026-12-03"
      quote: "A production-ready QUIC implementation in pure Go"
summary: "Check Go crypto/tls for QUIC for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/quic-go/quic-go
    title: quic-go/quic-go repository description
    published: null
    accessed: '2026-12-03'
    quote: A production-ready QUIC implementation in pure Go
    id: key-exchange-1
  - url: https://github.com/quic-go/quic-go
    title: quic-go/quic-go repository description
    published: null
    accessed: '2026-12-03'
    quote: A production-ready QUIC implementation in pure Go
    id: signatures-1
  - id: quic-go-tls
    url: https://quic-go.net/docs/quic/connection/
    title: quic-go connection TLS configuration
    quote: TLS configuration callbacks, e.g.
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: QUIC handshake using Go TLS
    operation: tls
    plane: data
    applies_when: Check Go crypto/tls for QUIC for the effective algorithms.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - quic-go-tls
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Go crypto/tls for QUIC.
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: unknown
        note: Inherits from Go crypto/tls for QUIC.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: tls
        target: go/crypto/tls
        version_constraint: Go 1.24 or later for standardized ML-KEM
        applies_when: Check Go crypto/tls for QUIC for the effective algorithms.
        feature: Go crypto/tls implementation
        source_refs:
          - quic-go-tls
        selection: selected
        evaluation:
          status: unresolved
          note: The compiled Go toolchain and supplied tls.Config determine the supported groups.
dependencies:
  - target: go/github.com/quic-go/go-ossfuzz-seeds
    constraint: v0.1.0
    usage: runtime
    source: https://proxy.golang.org/github.com/quic-go/quic-go/@v/v0.66.0.mod
    basis: declared
  - target: go/github.com/quic-go/qpack
    constraint: v0.6.0
    usage: runtime
    source: https://proxy.golang.org/github.com/quic-go/quic-go/@v/v0.66.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/github.com/quic-go/quic-go/@v/v0.66.0.mod
    basis: declared
  - target: go/go.uber.org/mock
    constraint: v0.5.2
    usage: runtime
    source: https://proxy.golang.org/github.com/quic-go/quic-go/@v/v0.66.0.mod
    basis: declared
  - target: go/golang.org/x/crypto
    constraint: v0.54.0
    usage: runtime
    source: https://proxy.golang.org/github.com/quic-go/quic-go/@v/v0.66.0.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.56.0
    usage: runtime
    source: https://proxy.golang.org/github.com/quic-go/quic-go/@v/v0.66.0.mod
    basis: declared
  - target: go/golang.org/x/sync
    constraint: v0.22.0
    usage: runtime
    source: https://proxy.golang.org/github.com/quic-go/quic-go/@v/v0.66.0.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.47.0
    usage: runtime
    source: https://proxy.golang.org/github.com/quic-go/quic-go/@v/v0.66.0.mod
    basis: declared
---

Check Go crypto/tls for QUIC for the effective algorithms.
