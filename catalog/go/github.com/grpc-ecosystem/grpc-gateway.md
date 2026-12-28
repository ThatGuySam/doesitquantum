---
schema_version: 3
description: "gRPC-Gateway generates an HTTP reverse proxy from Protocol Buffers service definitions."
description_source: https://raw.githubusercontent.com/grpc-ecosystem/grpc-gateway/v1.16.0/README.md
latest_known_version: v1.16.0
latest_known_version_source: https://proxy.golang.org/github.com/grpc-ecosystem/grpc-gateway/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares google.golang.org/grpc, a networking dependency that can perform requests when used.
aliases: []
registry: go/github.com/grpc-ecosystem/grpc-gateway
id: github.com/grpc-ecosystem/grpc-gateway
name: github.com/grpc-ecosystem/grpc-gateway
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
upstream_url: https://github.com/grpc-ecosystem/grpc-gateway
dependencies:
  - target: go/github.com/antihax/optional
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/grpc-ecosystem/grpc-gateway/@v/v1.16.0.mod
    basis: declared
  - target: go/github.com/ghodss/yaml
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/grpc-ecosystem/grpc-gateway/@v/v1.16.0.mod
    basis: declared
  - target: go/github.com/golang/glog
    constraint: v0.0.0-20160126235308-23def4e6c14b
    usage: runtime
    source: https://proxy.golang.org/github.com/grpc-ecosystem/grpc-gateway/@v/v1.16.0.mod
    basis: declared
  - target: go/github.com/golang/protobuf
    constraint: v1.3.3
    usage: runtime
    source: https://proxy.golang.org/github.com/grpc-ecosystem/grpc-gateway/@v/v1.16.0.mod
    basis: declared
  - target: go/github.com/rogpeppe/fastuuid
    constraint: v1.2.0
    usage: runtime
    source: https://proxy.golang.org/github.com/grpc-ecosystem/grpc-gateway/@v/v1.16.0.mod
    basis: declared
  - target: go/golang.org/x/oauth2
    constraint: v0.0.0-20200107190931-bf48bf16ab8d
    usage: runtime
    source: https://proxy.golang.org/github.com/grpc-ecosystem/grpc-gateway/@v/v1.16.0.mod
    basis: declared
  - target: go/google.golang.org/genproto
    constraint: v0.0.0-20200513103714-09dca8ec2884
    usage: runtime
    source: https://proxy.golang.org/github.com/grpc-ecosystem/grpc-gateway/@v/v1.16.0.mod
    basis: declared
  - target: go/google.golang.org/grpc
    constraint: v1.33.1
    usage: runtime
    source: https://proxy.golang.org/github.com/grpc-ecosystem/grpc-gateway/@v/v1.16.0.mod
    basis: declared
---

The manifest declares google.golang.org/grpc, a networking dependency that can perform requests when used.
