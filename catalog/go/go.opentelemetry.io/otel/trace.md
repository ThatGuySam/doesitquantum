---
schema_version: 3
description: Package trace provides an implementation of the tracing part of the OpenTelemetry API.
description_source: https://pkg.go.dev/go.opentelemetry.io/otel/trace
latest_known_version: v1.48.0
latest_known_version_source: https://proxy.golang.org/go.opentelemetry.io/otel/trace/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package defines tracing interfaces for caller-selected implementations and exporters.
aliases: []
registry: go/go.opentelemetry.io/otel/trace
dependencies:
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/trace/@v/v1.48.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/trace/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/trace/@v/v1.48.0.mod
    basis: declared
    relationship: context
    scope: The trace API records span attributes, status codes and exception metadata.
id: "go.opentelemetry.io/otel/trace"
name: "go.opentelemetry.io/otel/trace"
kind: "package"
ecosystem: "go"
vendor: "open-telemetry"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/open-telemetry/opentelemetry-go
      title: open-telemetry/opentelemetry-go repository description
      published: null
      accessed: 2026-12-03
      quote: OpenTelemetry Go API and SDK
    - url: https://pkg.go.dev/go.opentelemetry.io/otel/trace@v1.48.0
      title: Go module publisher documentation
      published: null
      accessed: 2026-12-10
      quote: Package trace provides an implementation of the tracing part of the OpenTelemetry API.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/open-telemetry/opentelemetry-go
      title: open-telemetry/opentelemetry-go repository description
      published: null
      accessed: 2026-12-03
      quote: OpenTelemetry Go API and SDK
    - url: https://pkg.go.dev/go.opentelemetry.io/otel/trace@v1.48.0
      title: Go module publisher documentation
      published: null
      accessed: 2026-12-10
      quote: Package trace provides an implementation of the tracing part of the OpenTelemetry API.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
