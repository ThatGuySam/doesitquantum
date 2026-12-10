---
schema_version: 3
description: This repository holds supplementary Go packages for text processing, many involving Unicode.
description_source: https://pkg.go.dev/golang.org/x/text
latest_known_version: v0.45.0
latest_known_version_source: https://proxy.golang.org/golang.org/x/text/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: go/golang.org/x/text
dependencies:
  - target: go/golang.org/x/tools
    constraint: v0.53.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/text/@v/v0.45.0.mod
    basis: declared
id: "golang.org/x/text"
name: "golang.org/x/text"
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
    - url: "https://github.com/golang/text"
      title: "golang/text repository description"
      published: null
      accessed: "2026-12-03"
      quote: "[mirror] Go text processing support"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/golang/text"
      title: "golang/text repository description"
      published: null
      accessed: "2026-12-03"
      quote: "[mirror] Go text processing support"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-06"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
