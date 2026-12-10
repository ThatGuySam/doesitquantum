---
schema_version: 3
description: Package goleak is a Goroutine leak detector.
description_source: https://pkg.go.dev/go.uber.org/goleak
latest_known_version: v1.3.0
latest_known_version_source: https://proxy.golang.org/go.uber.org/goleak/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package detects goroutines left running after tests.
aliases: []
registry: go/go.uber.org/goleak
dependencies:
  - target: go/github.com/stretchr/testify
    constraint: v1.8.0
    usage: runtime
    source: https://proxy.golang.org/go.uber.org/goleak/@v/v1.3.0.mod
    basis: declared
id: "go.uber.org/goleak"
name: "go.uber.org/goleak"
kind: "package"
ecosystem: "go"
vendor: "uber-go"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/uber-go/goleak
      title: uber-go/goleak repository description
      published: null
      accessed: 2026-12-03
      quote: Goroutine leak detector
    - url: https://pkg.go.dev/go.uber.org/goleak@v1.3.0
      title: Go module publisher documentation
      published: null
      accessed: 2026-12-10
      quote: Package goleak is a Goroutine leak detector.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/uber-go/goleak
      title: uber-go/goleak repository description
      published: null
      accessed: 2026-12-03
      quote: Goroutine leak detector
    - url: https://pkg.go.dev/go.uber.org/goleak@v1.3.0
      title: Go module publisher documentation
      published: null
      accessed: 2026-12-10
      quote: Package goleak is a Goroutine leak detector.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
