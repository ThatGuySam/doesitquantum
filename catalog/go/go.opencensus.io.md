---
schema_version: 3
description: Package opencensus contains Go support for OpenCensus.
description_source: https://pkg.go.dev/go.opencensus.io
latest_known_version: v0.24.0
latest_known_version_source: https://proxy.golang.org/go.opencensus.io/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares google.golang.org/grpc, a networking dependency that can perform requests when used.
aliases: []
registry: go/go.opencensus.io
id: go.opencensus.io
name: go.opencensus.io
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: "The OpenCensus ochttp client uses Go’s http.DefaultTransport by default."
  sources:
    - url: https://raw.githubusercontent.com/census-instrumentation/opencensus-go/v0.24.0/plugin/ochttp/client.go
      title: OpenCensus v0.24.0 ochttp client
      published: null
      accessed: 2026-12-22
      quote: "By default http.DefaultTransport is used."
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The OpenCensus ochttp client uses Go’s http.DefaultTransport by default.
last_verified: 2026-12-22
confidence: primary
upstream_url: https://github.com/census-instrumentation/opencensus-go
dependencies:
  - target: go/github.com/golang/groupcache
    constraint: v0.0.0-20200121045136-8c9f03a8e57e
    usage: runtime
    source: https://proxy.golang.org/go.opencensus.io/@v/v0.24.0.mod
    basis: declared
  - target: go/github.com/golang/protobuf
    constraint: v1.4.3
    usage: runtime
    source: https://proxy.golang.org/go.opencensus.io/@v/v0.24.0.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.5.3
    usage: runtime
    source: https://proxy.golang.org/go.opencensus.io/@v/v0.24.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.8.1
    usage: runtime
    source: https://proxy.golang.org/go.opencensus.io/@v/v0.24.0.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.0.0-20201110031124-69a78807bb2b
    usage: runtime
    source: https://proxy.golang.org/go.opencensus.io/@v/v0.24.0.mod
    basis: declared
  - target: go/google.golang.org/grpc
    constraint: v1.33.2
    usage: runtime
    source: https://proxy.golang.org/go.opencensus.io/@v/v0.24.0.mod
    basis: declared
---

The OpenCensus ochttp client uses Go’s http.DefaultTransport by default.
