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
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/open-telemetry/opentelemetry-go/v1.48.0/README.md
    title: OpenTelemetry Go v1.48.0 SDK setup
    published: null
    accessed: 2026-12-10
    quote: "There are two steps to this process: instrument your application, and"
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
    label: Configured trace export
    operation: tls
    plane: data
    applies_when: An application installs the Go OpenTelemetry SDK as the API trace provider and configures the OTLP HTTP trace exporter with TLS.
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
        target: go/go.opentelemetry.io/otel/sdk
        version_constraint: OpenTelemetry Go v1.48.0 SDK with the OTLP HTTP exporter
        applies_when: An application installs the Go OpenTelemetry SDK as the API trace provider and configures the OTLP HTTP trace exporter with TLS.
        feature: Configured trace export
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
        target: go/go.opentelemetry.io/otel/sdk
        version_constraint: OpenTelemetry Go v1.48.0 SDK with the OTLP HTTP exporter
        applies_when: An application installs the Go OpenTelemetry SDK as the API trace provider and configures the OTLP HTTP trace exporter with TLS.
        feature: Configured trace export
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

No public-key cryptography in the package’s documented role.
