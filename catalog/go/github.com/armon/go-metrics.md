---
schema_version: 3
description: "This library instruments Go applications and sends runtime metrics to configured outputs."
description_source: https://raw.githubusercontent.com/armon/go-metrics/v0.4.1/README.md
latest_known_version: v0.4.1
latest_known_version_source: https://proxy.golang.org/github.com/armon/go-metrics/@v/v0.4.1.mod
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The package can send metrics to network sinks such as StatsD and Statsite.
aliases: []
registry: go/github.com/armon/go-metrics
id: github.com/armon/go-metrics
name: github.com/armon/go-metrics
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: no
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
summary: The package can send metrics to network sinks such as StatsD and Statsite.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/armon/go-metrics
dependencies:
  - target: go/github.com/DataDog/datadog-go
    constraint: v3.2.0+incompatible
    usage: runtime
    source: https://proxy.golang.org/github.com/armon/go-metrics/@v/v0.4.1.mod
    basis: declared
  - target: go/github.com/circonus-labs/circonus-gometrics
    constraint: v2.3.1+incompatible
    usage: runtime
    source: https://proxy.golang.org/github.com/armon/go-metrics/@v/v0.4.1.mod
    basis: declared
  - target: go/github.com/golang/protobuf
    constraint: v1.3.2
    usage: runtime
    source: https://proxy.golang.org/github.com/armon/go-metrics/@v/v0.4.1.mod
    basis: declared
  - target: go/github.com/hashicorp/go-immutable-radix
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/armon/go-metrics/@v/v0.4.1.mod
    basis: declared
  - target: go/github.com/pascaldekloe/goe
    constraint: v0.1.0
    usage: runtime
    source: https://proxy.golang.org/github.com/armon/go-metrics/@v/v0.4.1.mod
    basis: declared
  - target: go/github.com/prometheus/client_golang
    constraint: v1.4.0
    usage: runtime
    source: https://proxy.golang.org/github.com/armon/go-metrics/@v/v0.4.1.mod
    basis: declared
  - target: go/github.com/prometheus/client_model
    constraint: v0.2.0
    usage: runtime
    source: https://proxy.golang.org/github.com/armon/go-metrics/@v/v0.4.1.mod
    basis: declared
  - target: go/github.com/prometheus/common
    constraint: v0.9.1
    usage: runtime
    source: https://proxy.golang.org/github.com/armon/go-metrics/@v/v0.4.1.mod
    basis: declared
---

The package can send metrics to network sinks such as StatsD and Statsite.
