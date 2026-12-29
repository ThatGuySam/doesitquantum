---
schema_version: 3
description: The x/tools module provides tools and packages for static analysis of Go programs.
description_source: https://raw.githubusercontent.com/golang/tools/v0.54.0/README.md
latest_known_version: v0.54.0
latest_known_version_source: https://proxy.golang.org/golang.org/x/tools/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: go/golang.org/x/tools
dependencies:
  - target: go/github.com/google/go-cmp
    constraint: v0.6.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/tools/@v/v0.54.0.mod
    basis: declared
  - target: go/github.com/yuin/goldmark
    constraint: v1.4.13
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/tools/@v/v0.54.0.mod
    basis: declared
  - target: go/golang.org/x/mod
    constraint: v0.44.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/tools/@v/v0.54.0.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.65.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/tools/@v/v0.54.0.mod
    basis: declared
  - target: go/golang.org/x/sync
    constraint: v0.25.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/tools/@v/v0.54.0.mod
    basis: declared
  - target: go/golang.org/x/telemetry
    constraint: v0.0.0-20261209163622-71384a4e5764
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/tools/@v/v0.54.0.mod
    basis: declared
id: "golang.org/x/tools"
name: "golang.org/x/tools"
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
    - url: "https://github.com/golang/tools"
      title: "golang/tools repository description"
      published: null
      accessed: "2026-12-03"
      quote: "[mirror] Go Tools"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/golang/tools"
      title: "golang/tools repository description"
      published: null
      accessed: "2026-12-03"
      quote: "[mirror] Go Tools"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-13"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
