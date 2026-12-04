---
schema_version: 2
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
