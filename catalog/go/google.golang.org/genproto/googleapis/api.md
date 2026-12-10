---
schema_version: 3
description: Generated code for Google Cloud client libraries.
description_source: https://pkg.go.dev/google.golang.org/genproto/googleapis/api
latest_known_version: v0.0.0-20261208174415-ec42e8b014cb
latest_known_version_source: https://proxy.golang.org/google.golang.org/genproto/googleapis/api/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares google.golang.org/grpc, a networking dependency that can perform requests when used.
aliases: []
registry: go/google.golang.org/genproto/googleapis/api
id: google.golang.org/genproto/googleapis/api
name: google.golang.org/genproto/googleapis/api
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
upstream_url: https://github.com/googleapis/go-genproto
dependencies:
  - target: go/google.golang.org/genproto/googleapis/rpc
    constraint: v0.0.0-20261202194610-22e8acf14972
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/googleapis/api/@v/v0.0.0-20261208174415-ec42e8b014cb.mod
    basis: declared
  - target: go/google.golang.org/grpc
    constraint: v1.84.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/googleapis/api/@v/v0.0.0-20261208174415-ec42e8b014cb.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/googleapis/api/@v/v0.0.0-20261208174415-ec42e8b014cb.mod
    basis: declared
---

The manifest declares google.golang.org/grpc, a networking dependency that can perform requests when used.
