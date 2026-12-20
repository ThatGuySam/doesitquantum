---
schema_version: 3
description: The crypt configuration manager can connect to NATS through the NATS Go client.
description_source: https://proxy.golang.org/github.com/sagikazarmark/crypt/@v/v0.31.0.mod
latest_known_version: v0.32.0
latest_known_version_source: https://proxy.golang.org/github.com/sagikazarmark/crypt/@latest
latest_known_version_checked: 2026-12-20
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: The crypt configuration manager can connect to NATS through the NATS Go client.
aliases: []
registry: go/github.com/sagikazarmark/crypt
id: github.com/sagikazarmark/crypt
name: crypt remote configuration manager
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The crypt configuration manager can connect to NATS through the NATS Go client.
  sources:
    - url: https://proxy.golang.org/github.com/sagikazarmark/crypt/@v/v0.31.0.mod
      title: crypt 0.31.0 dependencies
      published: null
      accessed: 2026-12-10
      quote: github.com/nats-io/nats.go v1.45.0
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The crypt configuration manager can connect to NATS through the NATS Go client.
  sources:
    - url: https://proxy.golang.org/github.com/sagikazarmark/crypt/@v/v0.31.0.mod
      title: crypt 0.31.0 dependencies
      published: null
      accessed: 2026-12-10
      quote: github.com/nats-io/nats.go v1.45.0
summary: The crypt configuration manager can connect to NATS through the NATS Go client.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://proxy.golang.org/github.com/sagikazarmark/crypt/@v/v0.31.0.mod
dependencies:
  - target: go/cloud.google.com/go/firestore
    constraint: v1.30.0
    usage: runtime
    source: https://proxy.golang.org/github.com/sagikazarmark/crypt/@v/v0.32.0.mod
    basis: declared
  - target: go/github.com/hashicorp/consul/api
    constraint: v1.35.1
    usage: runtime
    source: https://proxy.golang.org/github.com/sagikazarmark/crypt/@v/v0.32.0.mod
    basis: declared
  - target: go/github.com/nats-io/nats.go
    constraint: v1.56.0
    usage: runtime
    source: https://proxy.golang.org/github.com/sagikazarmark/crypt/@v/v0.32.0.mod
    basis: declared
  - target: go/github.com/pkg/errors
    constraint: v0.9.1
    usage: runtime
    source: https://proxy.golang.org/github.com/sagikazarmark/crypt/@v/v0.32.0.mod
    basis: declared
  - target: go/go.etcd.io/etcd/api/v3
    constraint: v3.6.4
    usage: runtime
    source: https://proxy.golang.org/github.com/sagikazarmark/crypt/@v/v0.32.0.mod
    basis: declared
  - target: go/go.etcd.io/etcd/client/v2
    constraint: v2.305.22
    usage: runtime
    source: https://proxy.golang.org/github.com/sagikazarmark/crypt/@v/v0.32.0.mod
    basis: declared
  - target: go/go.etcd.io/etcd/client/v3
    constraint: v3.6.4
    usage: runtime
    source: https://proxy.golang.org/github.com/sagikazarmark/crypt/@v/v0.32.0.mod
    basis: declared
  - target: go/golang.org/x/crypto/openpgp
    constraint: v0.1.0-deprecated
    usage: runtime
    source: https://proxy.golang.org/github.com/sagikazarmark/crypt/@v/v0.32.0.mod
    basis: declared
  - target: go/google.golang.org/api
    constraint: v0.319.0
    usage: runtime
    source: https://proxy.golang.org/github.com/sagikazarmark/crypt/@v/v0.32.0.mod
    basis: declared
  - target: go/google.golang.org/grpc
    constraint: v1.86.0
    usage: runtime
    source: https://proxy.golang.org/github.com/sagikazarmark/crypt/@v/v0.32.0.mod
    basis: declared
---

The crypt configuration manager can connect to NATS through the NATS Go client.
