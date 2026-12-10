---
schema_version: 3
description: Gomock is a mocking framework for the Go programming language.
description_source: https://pkg.go.dev/github.com/golang/mock
latest_known_version: v1.6.0
latest_known_version_source: https://proxy.golang.org/github.com/golang/mock/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: go/github.com/golang/mock
dependencies:
  - target: go/golang.org/x/mod
    constraint: v0.4.2
    usage: runtime
    source: https://proxy.golang.org/github.com/golang/mock/@v/v1.6.0.mod
    basis: declared
  - target: go/golang.org/x/tools
    constraint: v0.1.1
    usage: runtime
    source: https://proxy.golang.org/github.com/golang/mock/@v/v1.6.0.mod
    basis: declared
id: "github.com/golang/mock"
name: "github.com/golang/mock"
kind: "package"
ecosystem: "go"
vendor: "golang"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/golang/mock"
      title: "golang/mock repository description"
      published: null
      accessed: "2026-12-03"
      quote: "GoMock is a mocking framework for the Go programming language."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/golang/mock"
      title: "golang/mock repository description"
      published: null
      accessed: "2026-12-03"
      quote: "GoMock is a mocking framework for the Go programming language."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
