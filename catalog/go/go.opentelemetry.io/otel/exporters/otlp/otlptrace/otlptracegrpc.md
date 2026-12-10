---
schema_version: 3
description: Package otlptracegrpc provides an OTLP span exporter using gRPC.
description_source: https://pkg.go.dev/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc
latest_known_version: v1.48.0
latest_known_version_source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares google.golang.org/grpc, a networking dependency that can perform requests when used.
aliases: []
registry: go/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc
id: go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc
name: go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc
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
summary: The manifest declares google.golang.org/grpc, a networking dependency that can perform requests when used.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/open-telemetry/opentelemetry-go
dependencies:
  - target: go/github.com/cenkalti/backoff/v7
    constraint: v7.0.3
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc/@v/v1.48.0.mod
    basis: declared
  - target: go/github.com/go-logr/logr
    constraint: v1.4.4
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc/@v/v1.48.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/exporters/otlp/otlptrace
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/metric
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/sdk
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/sdk/metric
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/trace
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/proto/otlp
    constraint: v1.11.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc/@v/v1.48.0.mod
    basis: declared
  - target: go/go.uber.org/goleak
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc/@v/v1.48.0.mod
    basis: declared
  - target: go/google.golang.org/genproto/googleapis/rpc
    constraint: v0.0.0-20261202194610-22e8acf14972
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc/@v/v1.48.0.mod
    basis: declared
  - target: go/google.golang.org/grpc
    constraint: v1.85.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc/@v/v1.48.0.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc/@v/v1.48.0.mod
    basis: declared
---

The manifest declares google.golang.org/grpc, a networking dependency that can perform requests when used.
