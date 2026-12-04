---
schema_version: 2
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
  note: "Inherits from Go net/http and crypto/tls when serving TLS."
  sources:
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
summary: "Check Go net/http and crypto/tls when serving TLS for the effective algorithms."
last_verified: "2026-12-03"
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
    applies_when: Check Go net/http and crypto/tls when serving TLS for the effective algorithms.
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
        note: Inherits from Go net/http and crypto/tls when serving TLS.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check Go net/http and crypto/tls when serving TLS for the effective algorithms.
