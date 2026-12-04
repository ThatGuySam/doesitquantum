---
schema_version: 3
description: Package storage provides an easy way to work with Google Cloud Storage.
description_source: https://pkg.go.dev/cloud.google.com/go/storage
latest_known_version: v1.71.1
latest_known_version_source: https://proxy.golang.org/cloud.google.com/go/storage/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go net/http or gRPC TLS."
  sources:
    - url: "https://github.com/googleapis/google-cloud-go"
      title: "googleapis/google-cloud-go repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Google Cloud Client Libraries for Go."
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
summary: "Check Go net/http or gRPC TLS for the effective algorithms."
last_verified: "2026-12-03"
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
    applies_when: Check Go net/http or gRPC TLS for the effective algorithms.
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
---

Check Go net/http or gRPC TLS for the effective algorithms.
