---
schema_version: 3
description: Package otlptracehttp provides an OTLP span exporter using HTTP with protobuf or JSON payloads.
description_source: https://pkg.go.dev/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp
latest_known_version: v1.48.0
latest_known_version_source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The OTLP HTTP trace exporter can pass configured TLS settings to its HTTP transport.
aliases: []
registry: go/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp
id: go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp
name: go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp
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
summary: The OTLP HTTP trace exporter can pass configured TLS settings to its HTTP transport.
last_verified: 2026-12-19
confidence: unverified
upstream_url: https://github.com/open-telemetry/opentelemetry-go
dependencies:
  - target: go/github.com/cenkalti/backoff/v7
    constraint: v7.0.3
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/github.com/go-logr/logr
    constraint: v1.4.4
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/exporters/otlp/otlptrace
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/metric
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/sdk
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/sdk/metric
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/trace
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/proto/otlp
    constraint: v1.11.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/google.golang.org/grpc
    constraint: v1.85.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp/@v/v1.48.0.mod
    basis: declared
statement_hosts:
  - raw.githubusercontent.com/open-telemetry
statements:
  - url: https://raw.githubusercontent.com/open-telemetry/opentelemetry-go/v1.48.0/exporters/otlp/otlptrace/otlptracehttp/client.go
    title: OpenTelemetry Go v1.48.0 HTTP trace client TLS configuration
    publisher: OpenTelemetry
    kind: documentation
    published: null
    accessed: 2026-12-19
    quote: "clonedTransport.TLSClientConfig = cfg.Traces.TLSCfg"
---

The OTLP HTTP trace exporter can pass configured TLS settings to its HTTP transport.

## Official statements

- [OpenTelemetry Go v1.48.0 HTTP trace client TLS configuration](<https://raw.githubusercontent.com/open-telemetry/opentelemetry-go/v1.48.0/exporters/otlp/otlptrace/otlptracehttp/client.go>) · read 2026-12-19
