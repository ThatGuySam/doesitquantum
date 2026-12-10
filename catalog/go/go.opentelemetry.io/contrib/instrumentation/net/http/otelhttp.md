---
schema_version: 3
description: Package otelhttp provides tracing and metrics instrumentation for HTTP servers and clients.
description_source: https://pkg.go.dev/go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp
latest_known_version: v0.73.0
latest_known_version_source: https://proxy.golang.org/go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Wraps net/http clients and servers (including Get/Post helpers) to add tracing; connections and TLS come from net/http.
aliases: []
registry: go/go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp
id: go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp
name: go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Wraps net/http clients and servers (including Get/Post helpers) to add tracing; connections and TLS come from net/http.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/open-telemetry/opentelemetry-go-contrib
dependencies:
  - target: go/github.com/felixge/httpsnoop
    constraint: v1.1.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp/@v/v0.73.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp/@v/v0.73.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp/@v/v0.73.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/metric
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp/@v/v0.73.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/sdk
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp/@v/v0.73.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/sdk/metric
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp/@v/v0.73.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/trace
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp/@v/v0.73.0.mod
    basis: declared
---

Wraps net/http clients and servers (including Get/Post helpers) to add tracing; connections and TLS come from net/http.
