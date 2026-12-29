---
schema_version: 3
description: Package component outlines the abstraction of components within the OpenTelemetry Collector.
description_source: https://pkg.go.dev/go.opentelemetry.io/collector/component
latest_known_version: v1.73.0
latest_known_version_source: https://proxy.golang.org/go.opentelemetry.io/collector/component/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Component abstractions for the Collector; no transport code.
aliases: []
registry: go/go.opentelemetry.io/collector/component
id: go.opentelemetry.io/collector/component
name: go.opentelemetry.io/collector/component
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
summary: Component abstractions for the Collector; no transport code.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/open-telemetry/opentelemetry-collector
dependencies:
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/collector/component/@v/v1.73.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/collector/pdata
    constraint: v1.73.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/collector/component/@v/v1.73.0.mod
    basis: declared
    relationship: context
    scope: Telemetry settings store resource attributes in a pcommon.Resource value.
  - target: go/go.opentelemetry.io/otel/metric
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/collector/component/@v/v1.73.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/trace
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/collector/component/@v/v1.73.0.mod
    basis: declared
  - target: go/go.uber.org/goleak
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/collector/component/@v/v1.73.0.mod
    basis: declared
  - target: go/go.uber.org/zap
    constraint: v1.28.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/collector/component/@v/v1.73.0.mod
    basis: declared
---

Component abstractions for the Collector; no transport code.
