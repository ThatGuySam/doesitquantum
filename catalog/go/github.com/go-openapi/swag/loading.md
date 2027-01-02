---
schema_version: 3
description: The loading module fetches remote OpenAPI documents with the Go standard HTTP client by default.
description_source: https://pkg.go.dev/github.com/go-openapi/swag/loading@v0.31.0
latest_known_version: v0.33.0
latest_known_version_source: https://proxy.golang.org/github.com/go-openapi/swag/loading/@latest
latest_known_version_checked: 2027-01-02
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
    - url: https://pkg.go.dev/github.com/go-openapi/swag/loading@v0.31.0
      title: go-openapi loading v0.31.0
      published: null
      accessed: 2026-12-19
      quote: Remote loading uses a standard net/http client.
signatures:
  status: unknown
  algorithm: null
  note: The installed transport, its settings and the peer determine the effective algorithm.
  since_version: null
  sources:
    - url: https://pkg.go.dev/github.com/go-openapi/swag/loading@v0.31.0
      title: go-openapi loading v0.31.0
      published: null
      accessed: 2026-12-19
      quote: Remote loading uses a standard net/http client.
summary: The loading module fetches remote OpenAPI documents with the Go standard HTTP client by default.
last_verified: 2026-12-19
confidence: primary
dependencies:
  - target: go/github.com/go-openapi/go-yaml
    constraint: v0.2.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/swag/loading/@v/v0.33.0.mod
    basis: declared
  - target: go/github.com/go-openapi/swag/yamlutils
    constraint: v0.33.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/swag/loading/@v/v0.33.0.mod
    basis: declared
  - target: go/github.com/go-openapi/testify/enable/go-yaml/v2
    constraint: v2.9.1
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/swag/loading/@v/v0.33.0.mod
    basis: declared
  - target: go/github.com/go-openapi/testify/v2
    constraint: v2.9.1
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/swag/loading/@v/v0.33.0.mod
    basis: declared
  - target: go/net/http
    constraint: v0.31.0, selecting the standard client for an HTTPS URL
    source: https://pkg.go.dev/github.com/go-openapi/swag/loading@v0.31.0
    basis: inferred
    phase: runtime
    usage: possible
statement_hosts:
  - proxy.golang.org
statements:
  - url: https://proxy.golang.org/github.com/go-openapi/swag/loading/@v/v0.31.0.info
    title: go-openapi loading v0.31.0 on the Go module proxy
    publisher: Go module proxy
    kind: status
    published: null
    accessed: 2026-12-29
    quote: "\"Version\":\"v0.31.0\""
---

The loading module fetches remote OpenAPI documents with the Go standard HTTP client by default.

[Upstream documentation](https://pkg.go.dev/github.com/go-openapi/swag/loading@v0.31.0)

## Official statements

- [go-openapi loading v0.31.0 on the Go module proxy](<https://proxy.golang.org/github.com/go-openapi/swag/loading/@v/v0.31.0.info>) · read 2026-12-29
