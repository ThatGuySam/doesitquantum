---
schema_version: 3
description: Package otel provides global access to the OpenTelemetry API.
description_source: https://pkg.go.dev/go.opentelemetry.io/otel
latest_known_version: v1.48.0
latest_known_version_source: https://proxy.golang.org/go.opentelemetry.io/otel/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: go/go.opentelemetry.io/otel
dependencies:
  - target: go/github.com/cespare/xxhash/v2
    constraint: v2.3.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/@v/v1.48.0.mod
    basis: declared
  - target: go/github.com/go-logr/logr
    constraint: v1.4.4
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/@v/v1.48.0.mod
    basis: declared
  - target: go/github.com/go-logr/stdr
    constraint: v1.2.2
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/@v/v1.48.0.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/@v/v1.48.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/auto/sdk
    constraint: v1.2.2
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/log
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/metric
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/trace
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/@v/v1.48.0.mod
    basis: declared
id: "go.opentelemetry.io/otel"
name: "go.opentelemetry.io/otel"
kind: "package"
ecosystem: "go"
vendor: "open-telemetry"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/open-telemetry/opentelemetry-go"
      title: "open-telemetry/opentelemetry-go repository description"
      published: null
      accessed: "2026-12-03"
      quote: "OpenTelemetry Go API and SDK"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/open-telemetry/opentelemetry-go"
      title: "open-telemetry/opentelemetry-go repository description"
      published: null
      accessed: "2026-12-03"
      quote: "OpenTelemetry Go API and SDK"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
