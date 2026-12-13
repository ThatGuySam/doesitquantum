---
schema_version: 3
description: The loading module fetches remote OpenAPI documents with the Go standard HTTP client by default.
description_source: https://pkg.go.dev/github.com/go-openapi/swag/loading@v0.29.3
latest_known_version: v0.29.3
latest_known_version_source: https://proxy.golang.org/github.com/go-openapi/swag/loading/@v/v0.29.3.info
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: The loading module fetches remote OpenAPI documents with the Go standard HTTP client by default.
aliases: []
registry: go/github.com/go-openapi/swag/loading
id: github.com/go-openapi/swag/loading
name: go-openapi file loading
kind: package
ecosystem: go
vendor: go-openapi
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  algorithm: null
  note: The installed transport, its settings and the peer determine the effective algorithm.
  since_version: null
  sources:
    - url: https://pkg.go.dev/github.com/go-openapi/swag/loading@v0.29.3
      title: go-openapi loading v0.29.3
      published: null
      accessed: 2026-12-10
      quote: Remote loading uses a standard net/http client.
signatures:
  status: unknown
  algorithm: null
  note: The installed transport, its settings and the peer determine the effective algorithm.
  since_version: null
  sources:
    - url: https://pkg.go.dev/github.com/go-openapi/swag/loading@v0.29.3
      title: go-openapi loading v0.29.3
      published: null
      accessed: 2026-12-10
      quote: Remote loading uses a standard net/http client.
summary: The loading module fetches remote OpenAPI documents with the Go standard HTTP client by default.
last_verified: 2026-12-10
confidence: primary
dependencies:
  - target: go/github.com/go-openapi/swag/yamlutils
    constraint: v0.29.3
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/swag/loading/@v/v0.29.3.mod
    basis: declared
  - target: go/github.com/go-openapi/testify/enable/yaml/v2
    constraint: v2.8.1
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/swag/loading/@v/v0.29.3.mod
    basis: declared
  - target: go/github.com/go-openapi/testify/v2
    constraint: v2.8.1
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/swag/loading/@v/v0.29.3.mod
    basis: declared
  - target: go/net/http
    constraint: v0.29.2 and v0.29.3, selecting the standard client for an HTTPS URL
    source: https://pkg.go.dev/github.com/go-openapi/swag/loading@v0.29.3
    basis: inferred
    phase: runtime
    usage: possible
---

The loading module fetches remote OpenAPI documents with the Go standard HTTP client by default.

[Upstream documentation](https://pkg.go.dev/github.com/go-openapi/swag/loading@v0.29.3)
