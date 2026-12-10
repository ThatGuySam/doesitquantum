---
schema_version: 3
description: This Go library encodes and decodes JSON as an alternative to encoding/json.
description_source: https://pkg.go.dev/github.com/json-iterator/go
latest_known_version: v1.1.12
latest_known_version_source: https://proxy.golang.org/github.com/json-iterator/go/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package encodes and decodes caller-supplied JSON.
aliases: []
registry: go/github.com/json-iterator/go
dependencies:
  - target: go/github.com/davecgh/go-spew
    constraint: v1.1.1
    usage: runtime
    source: https://proxy.golang.org/github.com/json-iterator/go/@v/v1.1.12.mod
    basis: declared
  - target: go/github.com/google/gofuzz
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/json-iterator/go/@v/v1.1.12.mod
    basis: declared
  - target: go/github.com/modern-go/concurrent
    constraint: v0.0.0-20180228061459-e0a39a4cb421
    usage: runtime
    source: https://proxy.golang.org/github.com/json-iterator/go/@v/v1.1.12.mod
    basis: declared
  - target: go/github.com/modern-go/reflect2
    constraint: v1.0.2
    usage: runtime
    source: https://proxy.golang.org/github.com/json-iterator/go/@v/v1.1.12.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/github.com/json-iterator/go/@v/v1.1.12.mod
    basis: declared
id: "github.com/json-iterator/go"
name: "github.com/json-iterator/go"
kind: "package"
ecosystem: "go"
vendor: "json-iterator"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/json-iterator/go
      title: json-iterator/go repository description
      published: null
      accessed: 2026-12-03
      quote: A high-performance 100% compatible drop-in replacement of "encoding/json"
    - url: https://pkg.go.dev/github.com/json-iterator/go@v1.1.12
      title: Go module v1.1.12 documentation
      published: null
      accessed: 2026-12-10
      quote: jsoniter.Iterator provides a different set of interfaces
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/json-iterator/go
      title: json-iterator/go repository description
      published: null
      accessed: 2026-12-03
      quote: A high-performance 100% compatible drop-in replacement of "encoding/json"
    - url: https://pkg.go.dev/github.com/json-iterator/go@v1.1.12
      title: Go module v1.1.12 documentation
      published: null
      accessed: 2026-12-10
      quote: jsoniter.Iterator provides a different set of interfaces
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
