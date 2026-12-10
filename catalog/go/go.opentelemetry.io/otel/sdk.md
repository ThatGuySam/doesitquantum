---
schema_version: 3
description: Package sdk provides the OpenTelemetry default SDK for Go.
description_source: https://pkg.go.dev/go.opentelemetry.io/otel/sdk
latest_known_version: v1.48.0
latest_known_version_source: https://proxy.golang.org/go.opentelemetry.io/otel/sdk/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: go/go.opentelemetry.io/otel/sdk
dependencies:
  - target: go/github.com/go-logr/logr
    constraint: v1.4.4
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/sdk/@v/v1.48.0.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/sdk/@v/v1.48.0.mod
    basis: declared
  - target: go/github.com/google/uuid
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/sdk/@v/v1.48.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/sdk/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/sdk/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/metric
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/sdk/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/sdk/metric
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/sdk/@v/v1.48.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/trace
    constraint: v1.48.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/sdk/@v/v1.48.0.mod
    basis: declared
  - target: go/go.uber.org/goleak
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/sdk/@v/v1.48.0.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.50.0
    usage: runtime
    source: https://proxy.golang.org/go.opentelemetry.io/otel/sdk/@v/v1.48.0.mod
    basis: declared
id: "go.opentelemetry.io/otel/sdk"
name: "go.opentelemetry.io/otel/sdk"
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
last_verified: "2026-12-10"
confidence: "primary"
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/open-telemetry/opentelemetry-go/v1.48.0/sdk/trace/provider.go
    title: OpenTelemetry Go exporter setup
    published: null
    accessed: 2026-12-10
    quote: func WithBatcher(e SpanExporter
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: No public-key cryptography in the package’s documented role.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: OTLP trace export over HTTPS
    operation: tls
    plane: data
    applies_when: The application configures the SDK tracer provider with the OTLP HTTP exporter and a TLS endpoint.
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
        target: go/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp
        version_constraint: Go OpenTelemetry SDK v1.48.0 with the OTLP HTTP trace exporter
        applies_when: The application configures the SDK tracer provider with the OTLP HTTP exporter and a TLS endpoint.
        feature: OTLP trace export over HTTPS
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
        target: go/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp
        version_constraint: Go OpenTelemetry SDK v1.48.0 with the OTLP HTTP trace exporter
        applies_when: The application configures the SDK tracer provider with the OTLP HTTP exporter and a TLS endpoint.
        feature: OTLP trace export over HTTPS
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

No public-key cryptography in the package’s documented role.
