---
schema_version: 3
description: Module testify is a set of packages that provide many tools for testifying that your code will behave as you intend.
description_source: https://pkg.go.dev/github.com/stretchr/testify
latest_known_version: v1.12.1
latest_known_version_source: https://proxy.golang.org/github.com/stretchr/testify/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package supplies test assertions and mocks.
aliases: []
registry: go/github.com/stretchr/testify
dependencies:
  - target: go/github.com/stretchr/objx
    constraint: v0.5.3
    usage: runtime
    source: https://proxy.golang.org/github.com/stretchr/testify/@v/v1.12.1.mod
    basis: declared
  - target: go/go.yaml.in/yaml/v3
    constraint: v3.0.5
    usage: runtime
    source: https://proxy.golang.org/github.com/stretchr/testify/@v/v1.12.1.mod
    basis: declared
id: "github.com/stretchr/testify"
name: "github.com/stretchr/testify"
kind: "package"
ecosystem: "go"
vendor: "stretchr"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/stretchr/testify
      title: stretchr/testify repository description
      published: null
      accessed: 2026-12-03
      quote: A toolkit with common assertions and mocks that plays nicely with the standard library
    - url: https://pkg.go.dev/github.com/stretchr/testify@v1.12.1
      title: Go module publisher documentation
      published: null
      accessed: 2026-12-10
      quote: Module testify is a set of packages that provide many tools for testifying that your code will behave as you intend.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/stretchr/testify
      title: stretchr/testify repository description
      published: null
      accessed: 2026-12-03
      quote: A toolkit with common assertions and mocks that plays nicely with the standard library
    - url: https://pkg.go.dev/github.com/stretchr/testify@v1.12.1
      title: Go module publisher documentation
      published: null
      accessed: 2026-12-10
      quote: Module testify is a set of packages that provide many tools for testifying that your code will behave as you intend.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
