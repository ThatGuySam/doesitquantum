---
schema_version: 3
description: This Go client library provides access to Google Cloud Storage.
description_source: https://pkg.go.dev/cloud.google.com/go/storage
latest_known_version: v1.72.0
latest_known_version_source: https://proxy.golang.org/cloud.google.com/go/storage/@latest
latest_known_version_checked: 2026-12-18
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/cloud.google.com/go/storage
id: "cloud.google.com/go/storage"
name: "cloud.google.com/go/storage"
kind: "package"
ecosystem: "go"
vendor: "googleapis"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: pq-default
  since_version: null
  algorithm: X25519MLKEM768
  note: Storage v1.71.1 requires Go 1.26. On the default HTTPS transport, Go offers X25519MLKEM768 and Google's standard API front ends support hybrid ML-KEM. Custom transports, endpoints, and group overrides can change negotiation.
  sources:
    - id: search-20261210-key-exchange-1
      url: https://raw.githubusercontent.com/googleapis/google-cloud-go/storage/v1.71.1/storage/http_client.go
      title: raw.githubusercontent.com · storage/http_client.go
      published: null
      accessed: 2026-12-11
      quote: hc, ep, err := htransport.NewClient(ctx, s.clientOption...)
    - id: search-20261210-key-exchange-2
      url: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.71.1.mod
      title: proxy.golang.org · @v/v1.71.1.mod
      published: null
      accessed: 2026-12-11
      quote: go 1.26.0
    - id: search-20261210-key-exchange-3
      url: https://go.dev/doc/go1.24
      title: go.dev · doc/go1.24
      published: null
      accessed: 2026-12-11
      quote: X25519MLKEM768 key exchange mechanism is now supported and is enabled by default
    - id: search-20261210-key-exchange-4
      url: https://cloud.google.com/blog/products/identity-security/pqc-in-plaintext-google-clouds-post-quantum-cryptography-roadmap?hl=en
      title: cloud.google.com · identity-security/pqc-in-plaintext-google-clouds-post-quantum-cryptography-roadmap
      published: null
      accessed: 2026-12-11
      quote: Google Cloud API endpoints now offer quantum-safe key exchange
    - id: search-20261210-key-exchange-5
      url: https://docs.cloud.google.com/storage/docs/request-endpoints
      title: docs.cloud.google.com · docs/request-endpoints
      published: null
      accessed: 2026-12-11
      quote: storage.googleapis.com
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go TLS and Cloud Storage signed-URL mechanism."
  sources:
    - url: "https://github.com/googleapis/google-cloud-go"
      title: "googleapis/google-cloud-go repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Google Cloud Client Libraries for Go."
summary: The Go Storage client v1.71.1 offers hybrid ML-KEM on the default HTTPS path to compatible Google endpoints. Custom transports can change the result.
last_verified: "2026-12-12"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/googleapis/google-cloud-go
    title: googleapis/google-cloud-go repository description
    published: null
    accessed: '2026-12-03'
    quote: Google Cloud Client Libraries for Go.
    id: key-exchange-1
  - url: https://github.com/googleapis/google-cloud-go
    title: googleapis/google-cloud-go repository description
    published: null
    accessed: '2026-12-03'
    quote: Google Cloud Client Libraries for Go.
    id: signatures-1
  - id: storage-http
    url: https://pkg.go.dev/cloud.google.com/go/storage@v1.71.1
    title: Google Storage Go HTTP transport
    quote: NewClient creates a new Google Cloud Storage client using the HTTP transport.
    published: null
    accessed: '2026-12-03'
  - id: registry-2
    url: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.71.1.mod
    title: cloud.google.com/go/storage v1.71.1 registry dependency declaration
    quote: google.golang.org/grpc v1.85.0
    published: null
    accessed: '2026-12-03'
  - id: storage-grpc
    url: https://pkg.go.dev/cloud.google.com/go/storage@v1.71.1
    title: Google Storage Go gRPC transport
    quote: NewGRPCClient creates a new Storage client using the gRPC transport and API.
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: Cloud Storage Go HTTP client
    operation: tls
    plane: data
    applies_when: The Go Storage client v1.71.1 offers hybrid ML-KEM on the default HTTPS path to compatible Google endpoints. Custom transports can change the result.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - storage-http
      - registry-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: Storage v1.71.1 requires Go 1.26. On the default HTTPS transport, Go offers X25519MLKEM768 and Google's standard API front ends support hybrid ML-KEM. Custom transports, endpoints, and group overrides can change negotiation.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - search-20261210-key-exchange-1
          - search-20261210-key-exchange-2
          - search-20261210-key-exchange-3
          - search-20261210-key-exchange-4
          - search-20261210-key-exchange-5
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: api
        target: go/google.golang.org/api
        version_constraint: v0.317.0
        applies_when: Check Go net/http or gRPC TLS for the effective algorithms.
        feature: Google API HTTP transport
        source_refs:
          - registry-2
          - storage-http
        selection: selected
        evaluation:
          status: unresolved
          note: The v1.71.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
  - id: grpc-tls
    label: Cloud Storage Go gRPC client
    operation: tls
    plane: data
    applies_when: Connections using NewGRPCClient rather than the default HTTP constructor.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - storage-grpc
      - registry-2
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Go net/http or gRPC TLS.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: grpc
        target: go/google.golang.org/grpc
        version_constraint: v1.85.0
        applies_when: Connections using NewGRPCClient rather than the default HTTP constructor.
        feature: Selected gRPC transport
        source_refs:
          - registry-2
          - storage-grpc
        selection: selected
        evaluation:
          status: unresolved
          note: The v1.71.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: go/cloud.google.com/go
    constraint: v0.123.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/cloud.google.com/go/auth
    constraint: v0.24.7
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/cloud.google.com/go/compute/metadata
    constraint: v0.10.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/cloud.google.com/go/iam
    constraint: v1.15.1
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/cloud.google.com/go/longrunning
    constraint: v1.5.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/github.com/GoogleCloudPlatform/opentelemetry-operations-go/exporter/metric
    constraint: v0.63.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/github.com/google/uuid
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/github.com/googleapis/gax-go/v2
    constraint: v2.27.1
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/contrib/detectors/gcp
    constraint: v1.47.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp
    constraint: v0.72.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/exporters/stdout/stdoutmetric
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/metric
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/sdk
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/sdk/metric
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/trace
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.65.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/golang.org/x/oauth2
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/golang.org/x/sync
    constraint: v0.25.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/google.golang.org/api
    constraint: v0.319.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/google.golang.org/genproto
    constraint: v0.0.0-20261123191846-1e707ab9fbc2
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/google.golang.org/genproto/googleapis/api
    constraint: v0.0.0-20261208174415-ec42e8b014cb
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/google.golang.org/genproto/googleapis/rpc
    constraint: v0.0.0-20261208174415-ec42e8b014cb
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/google.golang.org/grpc
    constraint: v1.86.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/storage/@v/v1.72.0.mod
    basis: declared
---

The Go Storage client v1.71.1 offers hybrid ML-KEM on the default HTTPS path to compatible Google endpoints. Custom transports can change the result.
