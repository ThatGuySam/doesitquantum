---
schema_version: 3
description: This repository holds supplementary Go image packages.
description_source: https://pkg.go.dev/golang.org/x/image
latest_known_version: v0.49.0
latest_known_version_source: https://proxy.golang.org/golang.org/x/image/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: go/golang.org/x/image
dependencies:
  - target: go/golang.org/x/sys
    constraint: v0.51.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/image/@v/v0.49.0.mod
    basis: declared
  - target: go/golang.org/x/text
    constraint: v0.45.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/image/@v/v0.49.0.mod
    basis: declared
id: "golang.org/x/image"
name: "golang.org/x/image"
kind: "package"
ecosystem: "go"
vendor: "Go project"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/golang/image"
      title: "golang/image repository description"
      published: null
      accessed: "2026-12-03"
      quote: "[mirror] Go supplementary image libraries"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/golang/image"
      title: "golang/image repository description"
      published: null
      accessed: "2026-12-03"
      quote: "[mirror] Go supplementary image libraries"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
