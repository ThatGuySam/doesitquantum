---
schema_version: 3
description: Shared code for kubernetes core components.
description_source: https://pkg.go.dev/k8s.io/component-base
latest_known_version: v0.37.4
latest_known_version_source: https://proxy.golang.org/k8s.io/component-base/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Kubernetes component utilities can export traces through OpenTelemetry and serve HTTP metrics.
aliases: []
registry: go/k8s.io/component-base
id: k8s.io/component-base
name: k8s.io/component-base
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
summary: Kubernetes component utilities can export traces through OpenTelemetry and serve HTTP metrics.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/kubernetes/component-base
dependencies:
  - target: go/github.com/blang/semver/v4
    constraint: v4.0.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/go-logr/logr
    constraint: v1.4.3
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/go-logr/zapr
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/moby/term
    constraint: v0.5.2
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/prometheus/client_golang
    constraint: v1.24.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/prometheus/client_model
    constraint: v0.6.2
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/prometheus/common
    constraint: v0.70.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/prometheus/procfs
    constraint: v0.21.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/spf13/cobra
    constraint: v1.10.2
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/spf13/pflag
    constraint: v1.0.10
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.11.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp
    constraint: v0.69.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel
    constraint: v1.44.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc
    constraint: v1.44.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/sdk
    constraint: v1.44.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/trace
    constraint: v1.44.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/go.uber.org/zap
    constraint: v1.27.1
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/go.yaml.in/yaml/v2
    constraint: v2.4.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.49.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/golang.org/x/text
    constraint: v0.43.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/apimachinery
    constraint: v0.37.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/client-go
    constraint: v0.37.4
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/klog/v2
    constraint: v2.140.0
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/k8s.io/utils
    constraint: v0.0.0-20260626114624-be93311217bd
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
  - target: go/sigs.k8s.io/json
    constraint: v0.0.0-20250730193827-2d320260d730
    usage: runtime
    source: https://proxy.golang.org/k8s.io/component-base/@v/v0.37.4.mod
    basis: declared
---

Kubernetes component utilities can export traces through OpenTelemetry and serve HTTP metrics.
