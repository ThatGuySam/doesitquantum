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
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/open-telemetry/opentelemetry-go-contrib/instrumentation/net/http/otelhttp/v0.73.0/instrumentation/net/http/otelhttp/transport.go
    title: OpenTelemetry Go HTTP instrumentation
    published: null
    accessed: 2026-12-10
    quote: http.DefaultTransport
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: Wraps net/http clients and servers (including Get/Post helpers) to add tracing; connections and TLS come from net/http.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs: []
      - role: client
        capability: signatures
        status: unknown
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: OpenTelemetry Go HTTP instrumentation
    operation: tls
    plane: data
    applies_when: HTTPS using the instrumented Go default HTTP transport.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: go/net/http
        version_constraint: Go standard-library provider in the selected toolchain
        applies_when: HTTPS using the instrumented Go default HTTP transport.
        feature: OpenTelemetry Go HTTP instrumentation
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: go/net/http
        version_constraint: Go standard-library provider in the selected toolchain
        applies_when: HTTPS using the instrumented Go default HTTP transport.
        feature: OpenTelemetry Go HTTP instrumentation
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

Wraps net/http clients and servers (including Get/Post helpers) to add tracing; connections and TLS come from net/http.
