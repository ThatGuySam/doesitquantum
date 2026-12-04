---
schema_version: 3
description: Package grpc implements an RPC system called gRPC.
description_source: https://pkg.go.dev/google.golang.org/grpc
latest_known_version: v1.85.0
latest_known_version_source: https://proxy.golang.org/google.golang.org/grpc/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/google.golang.org/grpc
id: "google.golang.org/grpc"
name: "google.golang.org/grpc"
kind: "package"
ecosystem: "go"
vendor: "grpc"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-opt-in"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "Configure gRPC TLS credentials. With Go 1.24 or later, the default crypto/tls groups include the hybrid unless they have been overridden."
  sources:
    - url: "https://pkg.go.dev/google.golang.org/grpc/credentials"
      title: "gRPC Go transport credentials"
      published: null
      accessed: "2026-12-03"
      quote: "NewTLS uses c to construct a TransportCredentials based on TLS."
    - url: "https://pkg.go.dev/crypto/tls"
      title: "Go crypto/tls documentation"
      published: null
      accessed: "2026-12-03"
      quote: "From Go 1.24, the default includes the [X25519MLKEM768] hybrid"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The configured Go TLS credentials and peer determine the authentication scheme."
  sources:
    - url: "https://pkg.go.dev/google.golang.org/grpc/credentials"
      title: "gRPC Go transport credentials"
      published: null
      accessed: "2026-12-03"
      quote: "NewTLS uses c to construct a TransportCredentials based on TLS."
summary: "Check Go crypto/tls or configured transport credentials for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pkg.go.dev/google.golang.org/grpc/credentials
    title: gRPC Go transport credentials
    published: null
    accessed: '2026-12-03'
    quote: NewTLS uses c to construct a TransportCredentials based on TLS.
    id: key-exchange-1
  - url: https://pkg.go.dev/crypto/tls
    title: Go crypto/tls documentation
    published: null
    accessed: '2026-12-03'
    quote: From Go 1.24, the default includes the [X25519MLKEM768] hybrid
    id: key-exchange-2
  - url: https://pkg.go.dev/google.golang.org/grpc/credentials
    title: gRPC Go transport credentials
    published: null
    accessed: '2026-12-03'
    quote: NewTLS uses c to construct a TransportCredentials based on TLS.
    id: signatures-1
  - id: grpc-tls
    url: https://pkg.go.dev/google.golang.org/grpc/credentials
    title: gRPC TLS credentials
    quote: NewTLS uses c to construct a TransportCredentials based on TLS.
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: gRPC with Go TLS credentials
    operation: tls
    plane: data
    applies_when: Check Go crypto/tls or configured transport credentials for the effective algorithms.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - grpc-tls
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Configure gRPC TLS credentials. With Go 1.24 or later, the default crypto/tls groups include the hybrid unless they have been overridden.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: Configure gRPC TLS credentials. With Go 1.24 or later, the default crypto/tls groups include the hybrid unless they have been overridden.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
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
        applies_when: Check Go crypto/tls or configured transport credentials for the effective algorithms.
        feature: Go crypto/tls implementation
        source_refs:
          - grpc-tls
        selection: selected
        evaluation:
          status: unresolved
          note: The compiled Go toolchain and supplied tls.Config determine the supported groups.
---

Check Go crypto/tls or configured transport credentials for the effective algorithms.
