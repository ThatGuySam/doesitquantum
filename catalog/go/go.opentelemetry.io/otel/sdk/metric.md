---
schema_version: 3
description: Package metric provides an implementation of the OpenTelemetry metrics SDK.
description_source: https://pkg.go.dev/go.opentelemetry.io/otel/sdk/metric
latest_known_version: v1.48.0
latest_known_version_source: https://proxy.golang.org/go.opentelemetry.io/otel/sdk/metric/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: In-process metrics SDK; network exporters are separate modules.
aliases: []
registry: go/go.opentelemetry.io/otel/sdk/metric
id: go.opentelemetry.io/otel/sdk/metric
name: go.opentelemetry.io/otel/sdk/metric
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: In-process metrics SDK; network exporters are separate modules.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/open-telemetry/opentelemetry-go
dependencies:
  - target: go/github.com/go-logr/logr
    constraint: v1.4.4
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/sdk/metric/@v/v1.48.0.mod
    basis: declared
  - target: go/github.com/go-logr/stdr
    constraint: v1.2.2
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/sdk/metric/@v/v1.48.0.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/sdk/metric/@v/v1.48.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/sdk/metric/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/sdk/metric/@v/v1.48.0.mod
    basis: declared
    relationship: context
    scope: The SDK reports errors and obtains a meter for its own instrumentation. The caller supplies the exporter.
  - target: go/go.opentelemetry.io/otel/metric
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/sdk/metric/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/metric/x
    constraint: v0.70.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/sdk/metric/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/sdk
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/sdk/metric/@v/v1.48.0.mod
    basis: declared
    relationship: context
    scope: The reader uses SDK resource metadata. The caller supplies a separate exporter.
  - target: go/go.opentelemetry.io/otel/trace
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/sdk/metric/@v/v1.48.0.mod
    basis: declared
---

In-process metrics SDK; network exporters are separate modules.
