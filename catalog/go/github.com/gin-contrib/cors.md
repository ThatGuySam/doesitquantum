---
schema_version: 3
description: Official CORS gin's middleware.
description_source: https://pkg.go.dev/github.com/gin-contrib/cors
latest_known_version: v1.7.11
latest_known_version_source: https://proxy.golang.org/github.com/gin-contrib/cors/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Gin middleware that sets CORS headers; opens no connections.
aliases: []
registry: go/github.com/gin-contrib/cors
id: github.com/gin-contrib/cors
name: github.com/gin-contrib/cors
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Gin middleware that sets CORS headers; opens no connections.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/gin-contrib/cors
dependencies:
  - target: go/github.com/gin-gonic/gin
    constraint: v1.12.0
    usage: runtime
    source: https://proxy.golang.org/github.com/gin-contrib/cors/@v/v1.7.11.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.11.1
    usage: runtime
    source: https://proxy.golang.org/github.com/gin-contrib/cors/@v/v1.7.11.mod
    basis: declared
---

Gin middleware that sets CORS headers; opens no connections.
