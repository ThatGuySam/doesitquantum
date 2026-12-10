---
schema_version: 3
description: "`grpc_middleware` is a collection of gRPC middleware packages: interceptors, helpers and tools."
description_source: https://packages.ecosyste.ms/api/v1/registries/proxy.golang.org/packages?sort=dependent_packages_count&order=desc&per_page=100&page=2
latest_known_version: v1.4.0
latest_known_version_source: https://proxy.golang.org/github.com/grpc-ecosystem/go-grpc-middleware/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares google.golang.org/grpc, a networking dependency that can perform requests when used.
aliases: []
registry: go/github.com/grpc-ecosystem/go-grpc-middleware
id: github.com/grpc-ecosystem/go-grpc-middleware
name: github.com/grpc-ecosystem/go-grpc-middleware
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
upstream_url: https://github.com/grpc-ecosystem/go-grpc-middleware
dependencies:
  - target: go/github.com/go-kit/log
    constraint: v0.1.0
    usage: runtime
    source: https://proxy.golang.org/github.com/grpc-ecosystem/go-grpc-middleware/@v/v1.4.0.mod
    basis: declared
  - target: go/github.com/gogo/protobuf
    constraint: v1.3.2
    usage: runtime
    source: https://proxy.golang.org/github.com/grpc-ecosystem/go-grpc-middleware/@v/v1.4.0.mod
    basis: declared
  - target: go/github.com/golang/protobuf
    constraint: v1.3.3
    usage: runtime
    source: https://proxy.golang.org/github.com/grpc-ecosystem/go-grpc-middleware/@v/v1.4.0.mod
    basis: declared
  - target: go/github.com/opentracing/opentracing-go
    constraint: v1.1.0
    usage: runtime
    source: https://proxy.golang.org/github.com/grpc-ecosystem/go-grpc-middleware/@v/v1.4.0.mod
    basis: declared
  - target: go/github.com/sirupsen/logrus
    constraint: v1.4.2
    usage: runtime
    source: https://proxy.golang.org/github.com/grpc-ecosystem/go-grpc-middleware/@v/v1.4.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.7.0
    usage: runtime
    source: https://proxy.golang.org/github.com/grpc-ecosystem/go-grpc-middleware/@v/v1.4.0.mod
    basis: declared
  - target: go/go.uber.org/zap
    constraint: v1.18.1
    usage: runtime
    source: https://proxy.golang.org/github.com/grpc-ecosystem/go-grpc-middleware/@v/v1.4.0.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.0.0-20201021035429-f5854403a974
    usage: runtime
    source: https://proxy.golang.org/github.com/grpc-ecosystem/go-grpc-middleware/@v/v1.4.0.mod
    basis: declared
  - target: go/golang.org/x/oauth2
    constraint: v0.0.0-20180821212333-d2e6202438be
    usage: runtime
    source: https://proxy.golang.org/github.com/grpc-ecosystem/go-grpc-middleware/@v/v1.4.0.mod
    basis: declared
  - target: go/google.golang.org/grpc
    constraint: v1.29.1
    usage: runtime
    source: https://proxy.golang.org/github.com/grpc-ecosystem/go-grpc-middleware/@v/v1.4.0.mod
    basis: declared
---

The manifest declares google.golang.org/grpc, a networking dependency that can perform requests when used.
