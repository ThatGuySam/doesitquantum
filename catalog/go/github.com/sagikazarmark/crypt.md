---
schema_version: 3
description: The crypt configuration manager can connect to NATS through the NATS Go client.
description_source: https://proxy.golang.org/github.com/sagikazarmark/crypt/@v/v0.31.0.mod
latest_known_version: v0.31.0
latest_known_version_source: https://proxy.golang.org/github.com/sagikazarmark/crypt/@latest
latest_known_version_checked: 2026-12-10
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
  - target: go/github.com/nats-io/nats.go
    constraint: v1.45.0 with TLS on the NATS server connection
    usage: possible
    phase: runtime
    source: https://proxy.golang.org/github.com/sagikazarmark/crypt/@v/v0.31.0.mod
    basis: declared
---

The crypt configuration manager can connect to NATS through the NATS Go client.
