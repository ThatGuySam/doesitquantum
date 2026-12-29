---
schema_version: 3
description: "This library uses Go generics to work with slices, maps and channels."
description_source: https://raw.githubusercontent.com/samber/lo/v1.53.0/README.md
latest_known_version: v1.53.0
latest_known_version_source: https://proxy.golang.org/github.com/samber/lo/@latest
latest_known_version_checked: 2026-12-09
status_changed: '2026-12-29'
applicability:
  value: applicable
  reason_code: dependency
  reason: The project’s Dockerfile runs make tools, which asks Go to install development tools.
  phase: build
aliases: []
registry: go/github.com/samber/lo
id: github.com/samber/lo
name: github.com/samber/lo
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The Dockerfile runs make tools. The Go installation, configured module source and cache determine whether a network request occurs and which group is used.
  sources:
    - url: https://raw.githubusercontent.com/samber/lo/cf6fb4f9b08c1d3d6e309581316f106dc30b458e/Dockerfile
      title: github.com/samber/lo v1.53.0 Dockerfile
      published: null
      accessed: '2026-12-29'
      quote: RUN make tools
    - url: https://raw.githubusercontent.com/samber/lo/cf6fb4f9b08c1d3d6e309581316f106dc30b458e/Makefile
      title: github.com/samber/lo v1.53.0 Makefile
      published: null
      accessed: '2026-12-29'
      quote: "tools:\n\tgo install github.com/cespare/reflex@latest"
    - url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/cmd/go/alldocs.go
      title: Go 1.27.5 command reference
      published: null
      accessed: '2026-12-29'
      quote: By default, the go command may download modules from https://proxy.golang.org.
    - url: https://raw.githubusercontent.com/samber/lo/cf6fb4f9b08c1d3d6e309581316f106dc30b458e/string.go
      title: github.com/samber/lo v1.53.0 string.go
      published: null
      accessed: '2026-12-29'
      quote: return cases.Title(language.English).String(str)
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The build does not establish the signature scheme used to authenticate a module source.
  sources:
    - url: https://raw.githubusercontent.com/samber/lo/cf6fb4f9b08c1d3d6e309581316f106dc30b458e/Dockerfile
      title: github.com/samber/lo v1.53.0 Dockerfile
      published: null
      accessed: '2026-12-29'
      quote: RUN make tools
    - url: https://raw.githubusercontent.com/samber/lo/cf6fb4f9b08c1d3d6e309581316f106dc30b458e/Makefile
      title: github.com/samber/lo v1.53.0 Makefile
      published: null
      accessed: '2026-12-29'
      quote: "tools:\n\tgo install github.com/cespare/reflex@latest"
    - url: https://raw.githubusercontent.com/golang/go/go1.27.5/src/cmd/go/alldocs.go
      title: Go 1.27.5 command reference
      published: null
      accessed: '2026-12-29'
      quote: By default, the go command may download modules from https://proxy.golang.org.
    - url: https://raw.githubusercontent.com/samber/lo/cf6fb4f9b08c1d3d6e309581316f106dc30b458e/string.go
      title: github.com/samber/lo v1.53.0 string.go
      published: null
      accessed: '2026-12-29'
      quote: return cases.Title(language.English).String(str)
summary: The string helpers run locally. Building the development image can download tools through Go.
last_verified: 2026-12-09
confidence: primary
upstream_url: https://github.com/samber/lo
dependencies:
  - target: go/golang.org/x/text
    constraint: v0.22.0
    usage: runtime
    source: https://proxy.golang.org/github.com/samber/lo/@v/v1.53.0.mod
    basis: declared
    relationship: context
    scope: The string helpers use English title casing.
---

The string helpers run locally. Building the development image can download tools through Go.
