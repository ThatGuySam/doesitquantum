---
schema_version: 3
description: Redigo is a Go client for the Redis / Valkey database.
description_source: https://pkg.go.dev/github.com/gomodule/redigo
latest_known_version: v1.9.3
latest_known_version_source: https://proxy.golang.org/github.com/gomodule/redigo/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: Redis client; optional TLS via crypto/tls.
aliases: []
registry: go/github.com/gomodule/redigo
id: github.com/gomodule/redigo
name: github.com/gomodule/redigo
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
summary: Redis client; optional TLS via crypto/tls.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/gomodule/redigo
dependencies:
  - target: go/github.com/stretchr/testify
    constraint: v1.8.4
    usage: runtime
    source: https://proxy.golang.org/github.com/gomodule/redigo/@v/v1.9.3.mod
    basis: declared
---

Redis client; optional TLS via crypto/tls.
