---
schema_version: 3
description: This repository contains Go libraries that are shared across Prometheus components and libraries.
description_source: https://pkg.go.dev/github.com/prometheus/common
latest_known_version: v0.74.0
latest_known_version_source: https://proxy.golang.org/github.com/prometheus/common/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/github.com/prometheus/common
id: "github.com/prometheus/common"
name: "github.com/prometheus/common"
kind: "package"
ecosystem: "go"
vendor: "prometheus"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go net/http and crypto/tls."
  sources:
    - url: "https://github.com/prometheus/common"
      title: "prometheus/common repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go libraries shared across Prometheus components and libraries."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go net/http and crypto/tls."
  sources:
    - url: "https://github.com/prometheus/common"
      title: "prometheus/common repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go libraries shared across Prometheus components and libraries."
summary: "Check Go net/http and crypto/tls for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/prometheus/common
    title: prometheus/common repository description
    published: null
    accessed: '2026-12-03'
    quote: Go libraries shared across Prometheus components and libraries.
    id: key-exchange-1
  - url: https://github.com/prometheus/common
    title: prometheus/common repository description
    published: null
    accessed: '2026-12-03'
    quote: Go libraries shared across Prometheus components and libraries.
    id: signatures-1
scopes:
  - id: tls
    label: Prometheus common outbound HTTP TLS
    operation: tls
    plane: data
    applies_when: Check Go net/http and crypto/tls for the effective algorithms.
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
        note: Inherits from Go net/http and crypto/tls.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check Go net/http and crypto/tls for the effective algorithms.
