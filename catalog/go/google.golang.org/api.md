---
schema_version: 3
description: Package api is the root of the packages used to access Google Cloud Services.
description_source: https://pkg.go.dev/google.golang.org/api
latest_known_version: v0.319.0
latest_known_version_source: https://proxy.golang.org/google.golang.org/api/@latest
latest_known_version_checked: 2026-12-15
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/google.golang.org/api
id: "google.golang.org/api"
name: "google.golang.org/api"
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
    - url: "https://github.com/googleapis/google-api-go-client"
      title: "googleapis/google-api-go-client repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Auto-generated Google APIs for Go."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go TLS and Google auth."
  sources:
    - url: "https://github.com/googleapis/google-api-go-client"
      title: "googleapis/google-api-go-client repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Auto-generated Google APIs for Go."
summary: "Google’s Go API clients can use HTTP or gRPC. The selected transport determines TLS settings, and the authentication configuration controls request credentials."
last_verified: "2026-12-23"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/googleapis/google-api-go-client
    title: googleapis/google-api-go-client repository description
    published: null
    accessed: '2026-12-03'
    quote: Auto-generated Google APIs for Go.
    id: key-exchange-1
  - url: https://github.com/googleapis/google-api-go-client
    title: googleapis/google-api-go-client repository description
    published: null
    accessed: '2026-12-03'
    quote: Auto-generated Google APIs for Go.
    id: signatures-1
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: A Google API client connects to a service using HTTPS or gRPC with TLS.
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
        note: Inherits from Go net/http or gRPC TLS.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: go/cloud.google.com/go/auth
    constraint: v0.24.7
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/cloud.google.com/go/auth/oauth2adapt
    constraint: v0.3.1
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/cloud.google.com/go/compute/metadata
    constraint: v0.10.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/github.com/google/s2a-go
    constraint: v0.1.11
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/github.com/google/uuid
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/github.com/googleapis/enterprise-certificate-proxy
    constraint: v0.3.26
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/github.com/googleapis/gax-go/v2
    constraint: v2.27.1
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/contrib/instrumentation/google.golang.org/grpc/otelgrpc
    constraint: v0.72.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp
    constraint: v0.72.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/golang.org/x/mod
    constraint: v0.44.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.65.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/golang.org/x/oauth2
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/golang.org/x/sync
    constraint: v0.25.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/golang.org/x/time
    constraint: v0.16.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/google.golang.org/genproto/googleapis/bytestream
    constraint: v0.0.0-20261208174415-ec42e8b014cb
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/google.golang.org/genproto/googleapis/rpc
    constraint: v0.0.0-20261208174415-ec42e8b014cb
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/google.golang.org/grpc
    constraint: v1.86.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/api/@v/v0.319.0.mod
    basis: declared
---

Google’s Go API clients can use HTTP or gRPC. The selected transport determines TLS settings, and the authentication configuration controls request credentials.

On 2026-12-15, [the Go module proxy](https://proxy.golang.org/google.golang.org/api/@latest) reported `"Version":"v0.319.0"`.

[Google API Go client v0.319.0 HTTP transport](https://raw.githubusercontent.com/googleapis/google-api-go-client/v0.319.0/transport/http/dial.go), accessed 2026-12-23, explains “If TLSCertificate is available, set TLSClientConfig as well.”
