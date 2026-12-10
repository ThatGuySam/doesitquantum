---
schema_version: 3
description: Package gjson provides searching for json strings.
description_source: https://pkg.go.dev/github.com/tidwall/gjson
latest_known_version: v1.21.3
latest_known_version_source: https://proxy.golang.org/github.com/tidwall/gjson/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package reads values from caller-supplied JSON.
aliases: []
registry: go/github.com/tidwall/gjson
dependencies:
  - target: go/github.com/tidwall/match
    constraint: v1.2.0
    usage: runtime
    source: https://proxy.golang.org/github.com/tidwall/gjson/@v/v1.21.3.mod
    basis: declared
  - target: go/github.com/tidwall/pretty
    constraint: v1.3.1
    usage: runtime
    source: https://proxy.golang.org/github.com/tidwall/gjson/@v/v1.21.3.mod
    basis: declared
id: "github.com/tidwall/gjson"
name: "github.com/tidwall/gjson"
kind: "package"
ecosystem: "go"
vendor: "tidwall"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/tidwall/gjson
      title: tidwall/gjson repository description
      published: null
      accessed: 2026-12-03
      quote: Get JSON values quickly - JSON parser for Go
    - url: https://pkg.go.dev/github.com/tidwall/gjson@v1.21.3
      title: Go module publisher documentation
      published: null
      accessed: 2026-12-10
      quote: Package gjson provides searching for json strings.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/tidwall/gjson
      title: tidwall/gjson repository description
      published: null
      accessed: 2026-12-03
      quote: Get JSON values quickly - JSON parser for Go
    - url: https://pkg.go.dev/github.com/tidwall/gjson@v1.21.3
      title: Go module publisher documentation
      published: null
      accessed: 2026-12-10
      quote: Package gjson provides searching for json strings.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
