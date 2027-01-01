---
schema_version: 3
description: Package cloud is the root of the packages used to access Google Cloud Services.
description_source: https://raw.githubusercontent.com/googleapis/google-cloud-go/v0.123.0/doc.go
latest_known_version: v0.123.0
latest_known_version_source: https://proxy.golang.org/cloud.google.com/go/@latest
latest_known_version_checked: 2027-01-01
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
  note: "Google Cloud clients use HTTP or gRPC. Check the transport used by the client."
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The module provides Google Cloud clients and integration helpers that use HTTP or gRPC.
last_verified: 2027-01-01
confidence: unverified
statement_hosts:
  - raw.githubusercontent.com/googleapis
statements:
  - url: https://raw.githubusercontent.com/googleapis/google-cloud-go/v0.123.0/doc.go
    title: Google Cloud Go v0.123.0 client transports
    publisher: Google Cloud
    published: null
    accessed: 2027-01-01
    kind: documentation
    quote: "clients either rely on HTTP or gRPC transports to communicate\nwith Google Cloud."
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

## Official statements

- [Google Cloud Go v0.123.0 client transports](<https://raw.githubusercontent.com/googleapis/google-cloud-go/v0.123.0/doc.go>) · read 2027-01-01
