---
schema_version: 3
description: "The Go client for the Google Compute Engine API manages compute resources."
description_source: https://raw.githubusercontent.com/googleapis/google-cloud-go/compute/v1.77.0/compute/README.md
latest_known_version: v1.77.0
latest_known_version_source: https://proxy.golang.org/cloud.google.com/go/compute/@latest
latest_known_version_checked: 2026-12-16
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The Compute Engine client calls the Google Cloud API using its Go transports.
aliases: []
registry: go/cloud.google.com/go/compute
id: cloud.google.com/go/compute
name: cloud.google.com/go/compute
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
summary: The Compute Engine client calls the Google Cloud API using its Go transports.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/googleapis/google-cloud-go
dependencies:
  - target: go/cloud.google.com/go
    constraint: v0.123.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/compute/@v/v1.77.0.mod
    basis: declared
  - target: go/github.com/googleapis/gax-go/v2
    constraint: v2.27.1
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/compute/@v/v1.77.0.mod
    basis: declared
  - target: go/google.golang.org/api
    constraint: v0.319.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/compute/@v/v1.77.0.mod
    basis: declared
  - target: go/google.golang.org/genproto
    constraint: v0.0.0-20261123191846-1e707ab9fbc2
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/compute/@v/v1.77.0.mod
    basis: declared
  - target: go/google.golang.org/genproto/googleapis/api
    constraint: v0.0.0-20261208174415-ec42e8b014cb
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/compute/@v/v1.77.0.mod
    basis: declared
  - target: go/google.golang.org/grpc
    constraint: v1.86.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/compute/@v/v1.77.0.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/compute/@v/v1.77.0.mod
    basis: declared
---

The Compute Engine client calls the Google Cloud API using its Go transports.
