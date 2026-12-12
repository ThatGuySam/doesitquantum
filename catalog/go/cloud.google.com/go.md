---
schema_version: 3
description: Package cloud is the root of the packages used to access Google Cloud Services.
description_source: https://packages.ecosyste.ms/api/v1/registries/proxy.golang.org/packages?sort=dependent_packages_count&order=desc&per_page=100&page=1
latest_known_version: v0.123.0
latest_known_version_source: https://proxy.golang.org/cloud.google.com/go/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The module provides Google Cloud clients and integration helpers that use HTTP or gRPC.
aliases: []
registry: go/cloud.google.com/go
id: cloud.google.com/go
name: cloud.google.com/go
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
summary: The module provides Google Cloud clients and integration helpers that use HTTP or gRPC.
last_verified: 2026-12-12
confidence: unverified
upstream_url: https://github.com/googleapis/google-cloud-go
dependencies:
  - target: go/cloud.google.com/go/storage
    constraint: v1.56.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/@v/v0.123.0.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/@v/v0.123.0.mod
    basis: declared
  - target: go/github.com/google/martian/v3
    constraint: v3.3.3
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/@v/v0.123.0.mod
    basis: declared
  - target: go/github.com/googleapis/gax-go/v2
    constraint: v2.15.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/@v/v0.123.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel
    constraint: v1.36.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/@v/v0.123.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/sdk
    constraint: v1.36.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/@v/v0.123.0.mod
    basis: declared
  - target: go/go.opentelemetry.io/otel/trace
    constraint: v1.36.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/@v/v0.123.0.mod
    basis: declared
  - target: go/golang.org/x/oauth2
    constraint: v0.30.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/@v/v0.123.0.mod
    basis: declared
  - target: go/google.golang.org/api
    constraint: v0.247.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/@v/v0.123.0.mod
    basis: declared
  - target: go/google.golang.org/genproto/googleapis/rpc
    constraint: v0.0.0-20250818200422-3122310a409c
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/@v/v0.123.0.mod
    basis: declared
  - target: go/google.golang.org/grpc
    constraint: v1.74.2
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/@v/v0.123.0.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.7
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/@v/v0.123.0.mod
    basis: declared
---

The module provides Google Cloud clients and integration helpers that use HTTP or gRPC.
