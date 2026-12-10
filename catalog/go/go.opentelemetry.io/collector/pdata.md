---
schema_version: 3
description: Package pdata provides the data model definitions for all supported pipeline data.
description_source: https://pkg.go.dev/go.opentelemetry.io/collector/pdata
latest_known_version: v1.73.0
latest_known_version_source: https://proxy.golang.org/go.opentelemetry.io/collector/pdata/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares google.golang.org/grpc, a networking dependency that can perform requests when used.
aliases: []
registry: go/go.opentelemetry.io/collector/pdata
id: go.opentelemetry.io/collector/pdata
name: go.opentelemetry.io/collector/pdata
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
upstream_url: https://github.com/open-telemetry/opentelemetry-collector
dependencies:
  - target: go/github.com/json-iterator/go
    constraint: v1.1.12
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/collector/pdata/@v/v1.73.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/collector/pdata/@v/v1.73.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/collector/featuregate
    constraint: v1.73.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/collector/pdata/@v/v1.73.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/collector/internal/testutil
    constraint: v0.167.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/collector/pdata/@v/v1.73.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/proto/slim/otlp
    constraint: v1.11.1
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/collector/pdata/@v/v1.73.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/proto/slim/otlp/collector/profiles/v1development
    constraint: v0.4.1
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/collector/pdata/@v/v1.73.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/proto/slim/otlp/profiles/v1development
    constraint: v0.4.1
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/collector/pdata/@v/v1.73.0.mod
    basis: declared
  - target: go/go.uber.org/goleak
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/collector/pdata/@v/v1.73.0.mod
    basis: declared
  - target: go/go.uber.org/multierr
    constraint: v1.11.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/collector/pdata/@v/v1.73.0.mod
    basis: declared
  - target: go/google.golang.org/grpc
    constraint: v1.85.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/collector/pdata/@v/v1.73.0.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/collector/pdata/@v/v1.73.0.mod
    basis: declared
---

The manifest declares google.golang.org/grpc, a networking dependency that can perform requests when used.
