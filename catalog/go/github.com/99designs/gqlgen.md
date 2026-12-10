---
schema_version: 3
description: go generate based graphql server library.
description_source: https://pkg.go.dev/github.com/99designs/gqlgen
latest_known_version: v0.17.98
latest_known_version_source: https://proxy.golang.org/github.com/99designs/gqlgen/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The GraphQL server uses Go HTTP and WebSocket packages for network transport.
aliases: []
registry: go/github.com/99designs/gqlgen
id: github.com/99designs/gqlgen
name: github.com/99designs/gqlgen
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
summary: The GraphQL server uses Go HTTP and WebSocket packages for network transport.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/99designs/gqlgen
dependencies:
  - target: go/github.com/coder/websocket
    constraint: v1.8.15
    usage: runtime
    source: https://proxy.golang.org/github.com/99designs/gqlgen/@v/v0.17.98.mod
    basis: declared
  - target: go/github.com/go-viper/mapstructure/v2
    constraint: v2.5.0
    usage: runtime
    source: https://proxy.golang.org/github.com/99designs/gqlgen/@v/v0.17.98.mod
    basis: declared
  - target: go/github.com/goccy/go-yaml
    constraint: v1.19.2
    usage: runtime
    source: https://proxy.golang.org/github.com/99designs/gqlgen/@v/v0.17.98.mod
    basis: declared
  - target: go/github.com/google/uuid
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/github.com/99designs/gqlgen/@v/v0.17.98.mod
    basis: declared
  - target: go/github.com/hashicorp/golang-lru/v2
    constraint: v2.0.7
    usage: runtime
    source: https://proxy.golang.org/github.com/99designs/gqlgen/@v/v0.17.98.mod
    basis: declared
  - target: go/github.com/logrusorgru/aurora/v4
    constraint: v4.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/99designs/gqlgen/@v/v0.17.98.mod
    basis: declared
  - target: go/github.com/mattn/go-colorable
    constraint: v0.1.16
    usage: runtime
    source: https://proxy.golang.org/github.com/99designs/gqlgen/@v/v0.17.98.mod
    basis: declared
  - target: go/github.com/mattn/go-isatty
    constraint: v0.0.24
    usage: runtime
    source: https://proxy.golang.org/github.com/99designs/gqlgen/@v/v0.17.98.mod
    basis: declared
  - target: go/github.com/sosodev/duration
    constraint: v1.4.0
    usage: runtime
    source: https://proxy.golang.org/github.com/99designs/gqlgen/@v/v0.17.98.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/github.com/99designs/gqlgen/@v/v0.17.98.mod
    basis: declared
  - target: go/github.com/urfave/cli/v3
    constraint: v3.14.0
    usage: runtime
    source: https://proxy.golang.org/github.com/99designs/gqlgen/@v/v0.17.98.mod
    basis: declared
  - target: go/github.com/vektah/gqlparser/v2
    constraint: v2.5.64
    usage: runtime
    source: https://proxy.golang.org/github.com/99designs/gqlgen/@v/v0.17.98.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.61.0
    usage: runtime
    source: https://proxy.golang.org/github.com/99designs/gqlgen/@v/v0.17.98.mod
    basis: declared
  - target: go/golang.org/x/sync
    constraint: v0.24.0
    usage: runtime
    source: https://proxy.golang.org/github.com/99designs/gqlgen/@v/v0.17.98.mod
    basis: declared
  - target: go/golang.org/x/text
    constraint: v0.43.0
    usage: runtime
    source: https://proxy.golang.org/github.com/99designs/gqlgen/@v/v0.17.98.mod
    basis: declared
  - target: go/golang.org/x/tools
    constraint: v0.52.0
    usage: runtime
    source: https://proxy.golang.org/github.com/99designs/gqlgen/@v/v0.17.98.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/github.com/99designs/gqlgen/@v/v0.17.98.mod
    basis: declared
---

The GraphQL server uses Go HTTP and WebSocket packages for network transport.
