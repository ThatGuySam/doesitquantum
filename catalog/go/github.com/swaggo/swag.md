---
schema_version: 3
description: Package swag converts Go annotations to Swagger Documentation 2.0.
description_source: https://pkg.go.dev/github.com/swaggo/swag
latest_known_version: v1.16.6
latest_known_version_source: https://proxy.golang.org/github.com/swaggo/swag/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: go/github.com/swaggo/swag
dependencies:
  - target: go/github.com/KyleBanks/depth
    constraint: v1.2.1
    usage: runtime
    source: https://proxy.golang.org/github.com/swaggo/swag/@v/v1.16.6.mod
    basis: declared
  - target: go/github.com/go-openapi/spec
    constraint: v0.20.4
    usage: runtime
    source: https://proxy.golang.org/github.com/swaggo/swag/@v/v1.16.6.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.7.0
    usage: runtime
    source: https://proxy.golang.org/github.com/swaggo/swag/@v/v1.16.6.mod
    basis: declared
  - target: go/github.com/urfave/cli/v2
    constraint: v2.3.0
    usage: runtime
    source: https://proxy.golang.org/github.com/swaggo/swag/@v/v1.16.6.mod
    basis: declared
  - target: go/golang.org/x/text
    constraint: v0.21.0
    usage: runtime
    source: https://proxy.golang.org/github.com/swaggo/swag/@v/v1.16.6.mod
    basis: declared
  - target: go/golang.org/x/tools
    constraint: v0.21.1-0.20240508182429-e35e4ccd0d2d
    usage: runtime
    source: https://proxy.golang.org/github.com/swaggo/swag/@v/v1.16.6.mod
    basis: declared
  - target: go/sigs.k8s.io/yaml
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/github.com/swaggo/swag/@v/v1.16.6.mod
    basis: declared
id: "github.com/swaggo/swag"
name: "github.com/swaggo/swag"
kind: "package"
ecosystem: "go"
vendor: "swaggo"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/swaggo/swag"
      title: "swaggo/swag repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Automatically generate RESTful API documentation with Swagger 2.0 for Go."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/swaggo/swag"
      title: "swaggo/swag repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Automatically generate RESTful API documentation with Swagger 2.0 for Go."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
