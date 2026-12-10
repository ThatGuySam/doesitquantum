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
dependencies:
  - target: go/github.com/alecthomas/kingpin/v2
    constraint: v2.4.0
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.74.0.mod
    basis: declared
  - target: go/github.com/golang-jwt/jwt/v5
    constraint: v5.3.1
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.74.0.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.74.0.mod
    basis: declared
  - target: go/github.com/google/uuid
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.74.0.mod
    basis: declared
  - target: go/github.com/julienschmidt/httprouter
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.74.0.mod
    basis: declared
  - target: go/github.com/munnerz/goautoneg
    constraint: v0.0.0-20191010083416-a7dc8b61c822
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.74.0.mod
    basis: declared
  - target: go/github.com/mwitkow/go-conntrack
    constraint: v0.0.0-20190716064945-2f068394615f
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.74.0.mod
    basis: declared
  - target: go/github.com/pandatix/go-abnf
    constraint: v0.5.5
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.74.0.mod
    basis: declared
  - target: go/github.com/prometheus/client_model
    constraint: v0.6.3
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.74.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.74.0.mod
    basis: declared
  - target: go/go.yaml.in/yaml/v2
    constraint: v2.4.5
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.74.0.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.62.0
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.74.0.mod
    basis: declared
  - target: go/golang.org/x/oauth2
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.74.0.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/github.com/prometheus/common/@v/v0.74.0.mod
    basis: declared
---

Check Go net/http and crypto/tls for the effective algorithms.
