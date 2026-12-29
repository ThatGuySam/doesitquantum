---
schema_version: 3
description: Package metric provides the OpenTelemetry API used to measure metrics about source code operation.
description_source: https://pkg.go.dev/go.opentelemetry.io/otel/metric
latest_known_version: v1.48.0
latest_known_version_source: https://proxy.golang.org/go.opentelemetry.io/otel/metric/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Metrics API interfaces only.
aliases: []
registry: go/go.opentelemetry.io/otel/metric
id: go.opentelemetry.io/otel/metric
name: go.opentelemetry.io/otel/metric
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
summary: Metrics API interfaces only.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/open-telemetry/opentelemetry-go
dependencies:
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/metric/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/metric/@v/v1.48.0.mod
    basis: declared
    relationship: context
    scope: The metric API builds local sets of instrumentation attributes.
---

Metrics API interfaces only.
