---
schema_version: 3
description: Package grpc implements an RPC system called gRPC.
description_source: https://pkg.go.dev/google.golang.org/grpc
latest_known_version: v1.86.0
latest_known_version_source: https://proxy.golang.org/google.golang.org/grpc/@latest
latest_known_version_checked: 2026-12-30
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
  requires: [api-call]
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "Configure gRPC TLS credentials. Go 1.24 added X25519MLKEM768 to its default groups. Go 1.26 added SecP256r1MLKEM768 and SecP384r1MLKEM1024. The TLS configuration can override those defaults."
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
    - url: https://go.dev/doc/go1.26
      title: Go 1.26 release notes on TLS defaults
      published: null
      accessed: 2026-12-14
      quote: "The hybrid SecP256r1MLKEM768 and SecP384r1MLKEM1024 post-quantum key\nexchanges are now enabled by default."
    - url: https://raw.githubusercontent.com/grpc/grpc-go/v1.86.0/credentials/tls.go
      title: "gRPC Go v1.86.0 TLS credentials"
      published: null
      accessed: 2026-12-30
      quote: "conn := tls.Client(rawConn, cfg)"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Go 1.27 supports ML-DSA signatures in TLS 1.3. The configured Go TLS credentials and peer determine the authentication scheme."
  sources:
    - url: "https://pkg.go.dev/google.golang.org/grpc/credentials"
      title: "gRPC Go transport credentials"
      published: null
      accessed: "2026-12-03"
      quote: "NewTLS uses c to construct a TransportCredentials based on TLS."
    - url: https://go.dev/doc/go1.27
      title: Go 1.27 release notes on TLS signatures
      published: null
      accessed: 2026-12-14
      quote: "crypto/tls now supports ML-DSA signatures in TLS 1.3"
    - url: https://raw.githubusercontent.com/grpc/grpc-go/v1.86.0/credentials/tls.go
      title: "gRPC Go v1.86.0 TLS credentials"
      published: null
      accessed: 2026-12-30
      quote: "conn := tls.Server(rawConn, c.config)"
summary: "A gRPC application can select Go TLS credentials. Go 1.24 includes X25519MLKEM768 in its default groups unless the application overrides them."
last_verified: "2026-12-30"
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
  - url: https://go.dev/doc/go1.26
    title: Go 1.26 release notes on TLS defaults
    published: null
    accessed: 2026-12-14
    quote: "The hybrid SecP256r1MLKEM768 and SecP384r1MLKEM1024 post-quantum key\nexchanges are now enabled by default."
    id: go-126-groups
scopes:
  - id: tls
    label: gRPC with Go TLS credentials
    operation: tls
    plane: data
    applies_when: The gRPC client or server configures TLS transport credentials with NewTLS.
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
        note: Configure gRPC TLS credentials. Go 1.24 added X25519MLKEM768 to its default groups. Go 1.26 added SecP256r1MLKEM768 and SecP384r1MLKEM1024. The TLS configuration can override those defaults.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - go-126-groups
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: Configure gRPC TLS credentials. Go 1.24 added X25519MLKEM768 to its default groups. Go 1.26 added SecP256r1MLKEM768 and SecP384r1MLKEM1024. The TLS configuration can override those defaults.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - go-126-groups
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
        applies_when: The credentials use Go’s TLS configuration and retain the hybrid key exchange groups.
        feature: Go crypto/tls implementation
        source_refs:
          - grpc-tls
        selection: selected
        evaluation:
          status: unresolved
          note: The compiled Go toolchain and supplied tls.Config determine the supported groups.
dependencies:
  - target: go/github.com/cespare/xxhash/v2
    constraint: v2.3.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/github.com/cncf/xds/go
    constraint: v0.0.0-20260202195803-dba9d589def2
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/github.com/envoyproxy/go-control-plane
    constraint: v0.14.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/github.com/envoyproxy/go-control-plane/envoy
    constraint: v1.40.1-0.20261014170222-9c4befd3c419
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/github.com/golang/glog
    constraint: v1.2.5
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/github.com/golang/protobuf
    constraint: v1.5.4
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/github.com/google/uuid
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/github.com/spiffe/go-spiffe/v2
    constraint: v2.8.2
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/contrib/detectors/gcp
    constraint: v1.46.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel
    constraint: v1.47.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/metric
    constraint: v1.47.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/sdk
    constraint: v1.47.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/sdk/metric
    constraint: v1.47.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/trace
    constraint: v1.47.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.60.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/golang.org/x/oauth2
    constraint: v0.37.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/golang.org/x/sync
    constraint: v0.23.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.48.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/gonum.org/v1/gonum
    constraint: v0.17.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/google.golang.org/genproto/googleapis/api
    constraint: v0.0.0-20260921155816-b14227669459
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/google.golang.org/genproto/googleapis/rpc
    constraint: v0.0.0-20260921155816-b14227669459
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/grpc/@v/v1.86.0.mod
    basis: declared
---

A gRPC application can select Go TLS credentials. Go 1.24 includes X25519MLKEM768 in its default groups unless the application overrides them.
