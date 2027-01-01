---
schema_version: 3
description: Package gin implements a HTTP web framework called gin.
description_source: https://pkg.go.dev/github.com/gin-gonic/gin
latest_known_version: v1.13.0
latest_known_version_source: https://proxy.golang.org/github.com/gin-gonic/gin/@latest
latest_known_version_checked: 2027-01-01
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/github.com/gin-gonic/gin
id: "github.com/gin-gonic/gin"
name: "github.com/gin-gonic/gin"
kind: "package"
ecosystem: "go"
vendor: "gin-gonic"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Gin v1.13.0 calls ListenAndServeTLS with the supplied certificate and key files. Check the Go TLS configuration for the enabled groups."
  sources:
    - url: https://raw.githubusercontent.com/gin-gonic/gin/v1.13.0/gin.go
      title: Gin v1.13.0 RunTLS
      published: null
      accessed: 2027-01-01
      quote: "err = server.ListenAndServeTLS(certFile, keyFile)"
    - url: "https://github.com/gin-gonic/gin"
      title: "gin-gonic/gin repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Gin is a high-performance HTTP web framework written in Go. It provides a Martini-like API but with significantly better performance—up to 40"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go net/http and crypto/tls when serving TLS."
  sources:
    - url: "https://github.com/gin-gonic/gin"
      title: "gin-gonic/gin repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Gin is a high-performance HTTP web framework written in Go. It provides a Martini-like API but with significantly better performance—up to 40"
summary: "Gin v1.13.0 calls Go’s ListenAndServeTLS with the supplied certificate and key files. TLS negotiation depends on the Go build, settings and client."
last_verified: "2027-01-01"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/gin-gonic/gin
    title: gin-gonic/gin repository description
    published: null
    accessed: '2026-12-03'
    quote: Gin is a high-performance HTTP web framework written in Go. It provides a Martini-like API but with significantly better performance—up to 40
    id: key-exchange-1
  - url: https://github.com/gin-gonic/gin
    title: gin-gonic/gin repository description
    published: null
    accessed: '2026-12-03'
    quote: Gin is a high-performance HTTP web framework written in Go. It provides a Martini-like API but with significantly better performance—up to 40
    id: signatures-1
scopes:
  - id: tls
    label: Go HTTPS server
    operation: tls
    plane: data
    applies_when: Gin serves HTTPS through the Go HTTP server using the supplied certificate and key.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: unknown
        note: Gin v1.13.0 calls ListenAndServeTLS with the supplied certificate and key files. Check the Go TLS configuration for the enabled groups.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: go/github.com/bytedance/sonic
    constraint: v1.15.0
    usage: runtime
    source: https://proxy.golang.org/github.com/gin-gonic/gin/@v/v1.13.0.mod
    basis: declared
  - target: go/github.com/gin-contrib/sse
    constraint: v1.1.0
    usage: runtime
    source: https://proxy.golang.org/github.com/gin-gonic/gin/@v/v1.13.0.mod
    basis: declared
  - target: go/github.com/go-playground/validator/v10
    constraint: v10.30.3
    usage: runtime
    source: https://proxy.golang.org/github.com/gin-gonic/gin/@v/v1.13.0.mod
    basis: declared
  - target: go/github.com/goccy/go-json
    constraint: v0.10.6
    usage: runtime
    source: https://proxy.golang.org/github.com/gin-gonic/gin/@v/v1.13.0.mod
    basis: declared
  - target: go/github.com/goccy/go-yaml
    constraint: v1.19.2
    usage: runtime
    source: https://proxy.golang.org/github.com/gin-gonic/gin/@v/v1.13.0.mod
    basis: declared
  - target: go/github.com/json-iterator/go
    constraint: v1.1.12
    usage: runtime
    source: https://proxy.golang.org/github.com/gin-gonic/gin/@v/v1.13.0.mod
    basis: declared
  - target: go/github.com/mattn/go-isatty
    constraint: v0.0.20
    usage: runtime
    source: https://proxy.golang.org/github.com/gin-gonic/gin/@v/v1.13.0.mod
    basis: declared
  - target: go/github.com/modern-go/reflect2
    constraint: v1.0.2
    usage: runtime
    source: https://proxy.golang.org/github.com/gin-gonic/gin/@v/v1.13.0.mod
    basis: declared
  - target: go/github.com/pelletier/go-toml/v2
    constraint: v2.2.4
    usage: runtime
    source: https://proxy.golang.org/github.com/gin-gonic/gin/@v/v1.13.0.mod
    basis: declared
  - target: go/github.com/quic-go/quic-go
    constraint: v0.60.0
    usage: runtime
    source: https://proxy.golang.org/github.com/gin-gonic/gin/@v/v1.13.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/github.com/gin-gonic/gin/@v/v1.13.0.mod
    basis: declared
  - target: go/github.com/ugorji/go/codec
    constraint: v1.3.1
    usage: runtime
    source: https://proxy.golang.org/github.com/gin-gonic/gin/@v/v1.13.0.mod
    basis: declared
  - target: go/go.mongodb.org/mongo-driver/v2
    constraint: v2.5.0
    usage: runtime
    source: https://proxy.golang.org/github.com/gin-gonic/gin/@v/v1.13.0.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.64.0
    usage: runtime
    source: https://proxy.golang.org/github.com/gin-gonic/gin/@v/v1.13.0.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.11
    usage: runtime
    source: https://proxy.golang.org/github.com/gin-gonic/gin/@v/v1.13.0.mod
    basis: declared
---

Gin v1.13.0 calls Go’s ListenAndServeTLS with the supplied certificate and key files. TLS negotiation depends on the Go build, settings and client.
