---
schema_version: 3
description: A Go client for the NATS messaging system (https://nats.io).
description_source: https://pkg.go.dev/github.com/nats-io/nats.go
latest_known_version: v1.56.0
latest_known_version_source: https://proxy.golang.org/github.com/nats-io/nats.go/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: NATS client; TLS via crypto/tls and NKey/JWT Ed25519 auth signing via nkeys.
aliases: []
registry: go/github.com/nats-io/nats.go
id: github.com/nats-io/nats.go
name: github.com/nats-io/nats.go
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
summary: NATS client; TLS via crypto/tls and NKey/JWT Ed25519 auth signing via nkeys.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/nats-io/nats.go
dependencies:
  - target: go/github.com/klauspost/compress
    constraint: v1.20.0
    usage: runtime
    source: https://proxy.golang.org/github.com/nats-io/nats.go/@v/v1.56.0.mod
    basis: declared
  - target: go/github.com/nats-io/nkeys
    constraint: v0.4.16
    usage: runtime
    source: https://proxy.golang.org/github.com/nats-io/nats.go/@v/v1.56.0.mod
    basis: declared
  - target: go/github.com/nats-io/nuid
    constraint: v1.0.1
    usage: runtime
    source: https://proxy.golang.org/github.com/nats-io/nats.go/@v/v1.56.0.mod
    basis: declared
---

NATS client; TLS via crypto/tls and NKey/JWT Ed25519 auth signing via nkeys.
