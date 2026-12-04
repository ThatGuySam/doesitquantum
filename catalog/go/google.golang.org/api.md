---
schema_version: 3
description: Package api is the root of the packages used to access Google Cloud Services.
description_source: https://pkg.go.dev/google.golang.org/api
latest_known_version: v0.317.0
latest_known_version_source: https://proxy.golang.org/google.golang.org/api/@latest
latest_known_version_checked: 2026-12-04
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
summary: "Check Go net/http or gRPC TLS for the effective algorithms."
last_verified: "2026-12-03"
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
    applies_when: Check Go net/http or gRPC TLS for the effective algorithms.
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
---

Check Go net/http or gRPC TLS for the effective algorithms.
