---
schema_version: 3
description: This is the Go client library for Prometheus.
description_source: https://pkg.go.dev/github.com/prometheus/client_golang
latest_known_version: v1.25.0
latest_known_version_source: https://proxy.golang.org/github.com/prometheus/client_golang/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/github.com/prometheus/client_golang
id: "github.com/prometheus/client_golang"
name: "github.com/prometheus/client_golang"
kind: "package"
ecosystem: "go"
vendor: "prometheus"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go net/http and crypto/tls for HTTP clients."
  sources:
    - url: "https://github.com/prometheus/client_golang"
      title: "prometheus/client_golang repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Prometheus instrumentation library for Go applications"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go net/http and crypto/tls for HTTP clients."
  sources:
    - url: "https://github.com/prometheus/client_golang"
      title: "prometheus/client_golang repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Prometheus instrumentation library for Go applications"
summary: "Check Go net/http and crypto/tls for HTTP clients for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/prometheus/client_golang
    title: prometheus/client_golang repository description
    published: null
    accessed: '2026-12-03'
    quote: Prometheus instrumentation library for Go applications
    id: key-exchange-1
  - url: https://github.com/prometheus/client_golang
    title: prometheus/client_golang repository description
    published: null
    accessed: '2026-12-03'
    quote: Prometheus instrumentation library for Go applications
    id: signatures-1
  - id: registry-1
    url: https://proxy.golang.org/github.com/prometheus/client_golang/@v/v1.25.0.mod
    title: github.com/prometheus/client_golang v1.25.0 registry dependency declaration
    quote: github.com/prometheus/common v0.72.0
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: Prometheus HTTP API client TLS
    operation: tls
    plane: data
    applies_when: Check Go net/http and crypto/tls for HTTP clients for the effective algorithms.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Go net/http and crypto/tls for HTTP clients.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: common
        target: go/github.com/prometheus/common
        version_constraint: v0.72.0
        applies_when: Check Go net/http and crypto/tls for HTTP clients for the effective algorithms.
        feature: Prometheus HTTP client configuration
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The v1.25.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Check Go net/http and crypto/tls for HTTP clients for the effective algorithms.
