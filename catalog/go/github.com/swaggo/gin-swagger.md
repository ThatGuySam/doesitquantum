---
schema_version: 3
description: gin middleware to automatically generate RESTful API documentation with Swagger 2.0.
description_source: https://pkg.go.dev/github.com/swaggo/gin-swagger
latest_known_version: v1.6.1
latest_known_version_source: https://proxy.golang.org/github.com/swaggo/gin-swagger/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Gin handler that serves generated Swagger UI files; opens no connections.
aliases: []
registry: go/github.com/swaggo/gin-swagger
id: github.com/swaggo/gin-swagger
name: github.com/swaggo/gin-swagger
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
summary: Gin handler that serves generated Swagger UI files; opens no connections.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/swaggo/gin-swagger
dependencies:
  - target: go/github.com/gin-contrib/gzip
    constraint: v0.0.6
    usage: runtime
    source: https://proxy.golang.org/github.com/swaggo/gin-swagger/@v/v1.6.1.mod
    basis: declared
  - target: go/github.com/gin-gonic/gin
    constraint: v1.9.1
    usage: runtime
    source: https://proxy.golang.org/github.com/swaggo/gin-swagger/@v/v1.6.1.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.8.3
    usage: runtime
    source: https://proxy.golang.org/github.com/swaggo/gin-swagger/@v/v1.6.1.mod
    basis: declared
  - target: go/github.com/swaggo/files
    constraint: v1.0.1
    usage: runtime
    source: https://proxy.golang.org/github.com/swaggo/gin-swagger/@v/v1.6.1.mod
    basis: declared
  - target: go/github.com/swaggo/swag
    constraint: v1.8.12
    usage: runtime
    source: https://proxy.golang.org/github.com/swaggo/gin-swagger/@v/v1.6.1.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/github.com/swaggo/gin-swagger/@v/v1.6.1.mod
    basis: declared
---

Gin handler that serves generated Swagger UI files; opens no connections.
