---
schema_version: 3
description: Official CORS gin's middleware.
description_source: https://pkg.go.dev/github.com/gin-contrib/cors
latest_known_version: v1.7.13
latest_known_version_source: https://proxy.golang.org/github.com/gin-contrib/cors/@latest
latest_known_version_checked: 2026-12-27
status_changed: '2026-12-29'
applicability:
  value: applicable
  reason_code: dependency
  reason: The install-tools target invokes Go to download modules for the development tools.
  phase: build
aliases: []
registry: go/github.com/gin-contrib/cors
id: github.com/gin-contrib/cors
name: github.com/gin-contrib/cors
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The install-tools target runs go mod download with go.tools.mod. The local cache, Go toolchain and module source determine any connection and key exchange.
  sources:
    - url: https://raw.githubusercontent.com/gin-contrib/cors/088e8890fdfa76fa1bdfddfea2e85535defb4ccb/Makefile
      title: github.com/gin-contrib/cors v1.7.13 Makefile
      published: null
      accessed: '2026-12-29'
      quote: "install-tools:\n\t$(GO) mod download $(TOOLS_MOD)"
    - url: https://raw.githubusercontent.com/gin-contrib/cors/088e8890fdfa76fa1bdfddfea2e85535defb4ccb/Makefile
      title: github.com/gin-contrib/cors v1.7.13 Makefile
      published: null
      accessed: '2026-12-29'
      quote: TOOLS_MOD := -modfile=$(CURDIR)/go.tools.mod
    - url: https://raw.githubusercontent.com/gin-contrib/cors/088e8890fdfa76fa1bdfddfea2e85535defb4ccb/go.tools.mod
      title: github.com/gin-contrib/cors v1.7.13 go.tools.mod
      published: null
      accessed: '2026-12-29'
      quote: tool github.com/golangci/golangci-lint/v2/cmd/golangci-lint
    - url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/cmd/go/alldocs.go
      title: Go 1.27.5 command reference
      published: null
      accessed: '2026-12-29'
      quote: By default, the go command may download modules from https://proxy.golang.org.
    - url: https://raw.githubusercontent.com/gin-contrib/cors/088e8890fdfa76fa1bdfddfea2e85535defb4ccb/config.go
      title: github.com/gin-contrib/cors v1.7.13 config.go
      published: null
      accessed: '2026-12-29'
      quote: c.Header("Access-Control-Allow-Origin", origin)
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Module download authentication depends on the configured module source and Go environment.
  sources:
    - url: https://raw.githubusercontent.com/gin-contrib/cors/088e8890fdfa76fa1bdfddfea2e85535defb4ccb/Makefile
      title: github.com/gin-contrib/cors v1.7.13 Makefile
      published: null
      accessed: '2026-12-29'
      quote: "install-tools:\n\t$(GO) mod download $(TOOLS_MOD)"
    - url: https://raw.githubusercontent.com/gin-contrib/cors/088e8890fdfa76fa1bdfddfea2e85535defb4ccb/Makefile
      title: github.com/gin-contrib/cors v1.7.13 Makefile
      published: null
      accessed: '2026-12-29'
      quote: TOOLS_MOD := -modfile=$(CURDIR)/go.tools.mod
    - url: https://raw.githubusercontent.com/gin-contrib/cors/088e8890fdfa76fa1bdfddfea2e85535defb4ccb/go.tools.mod
      title: github.com/gin-contrib/cors v1.7.13 go.tools.mod
      published: null
      accessed: '2026-12-29'
      quote: tool github.com/golangci/golangci-lint/v2/cmd/golangci-lint
    - url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/cmd/go/alldocs.go
      title: Go 1.27.5 command reference
      published: null
      accessed: '2026-12-29'
      quote: By default, the go command may download modules from https://proxy.golang.org.
    - url: https://raw.githubusercontent.com/gin-contrib/cors/088e8890fdfa76fa1bdfddfea2e85535defb4ccb/config.go
      title: github.com/gin-contrib/cors v1.7.13 config.go
      published: null
      accessed: '2026-12-29'
      quote: c.Header("Access-Control-Allow-Origin", origin)
summary: The CORS middleware sets response headers. The optional install-tools target can fetch development dependencies through Go.
last_verified: 2026-12-09
confidence: primary
upstream_url: https://github.com/gin-contrib/cors
dependencies:
  - target: go/github.com/gin-gonic/gin
    constraint: v1.13.0
    usage: runtime
    source: https://proxy.golang.org/github.com/gin-contrib/cors/@v/v1.7.13.mod
    basis: declared
    relationship: context
    scope: The middleware reads the request origin and sets response headers on a Gin context.
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/github.com/gin-contrib/cors/@v/v1.7.13.mod
    basis: declared
---

The CORS middleware sets response headers. The optional install-tools target can fetch development dependencies through Go.
