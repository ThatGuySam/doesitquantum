---
schema_version: 3
description: Package zap provides fast, structured, leveled logging.
description_source: https://pkg.go.dev/go.uber.org/zap
latest_known_version: v1.28.0
latest_known_version_source: https://proxy.golang.org/go.uber.org/zap/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package formats and writes log records to caller-selected sinks.
aliases: []
registry: go/go.uber.org/zap
dependencies:
  - target: go/github.com/stretchr/testify
    constraint: v1.8.1
    usage: runtime
    source: https://proxy.golang.org/go.uber.org/zap/@v/v1.28.0.mod
    basis: declared
  - target: go/go.uber.org/goleak
    constraint: v1.3.0
    usage: runtime
    source: https://proxy.golang.org/go.uber.org/zap/@v/v1.28.0.mod
    basis: declared
  - target: go/go.uber.org/multierr
    constraint: v1.10.0
    usage: runtime
    source: https://proxy.golang.org/go.uber.org/zap/@v/v1.28.0.mod
    basis: declared
  - target: go/go.yaml.in/yaml/v3
    constraint: v3.0.4
    usage: runtime
    source: https://proxy.golang.org/go.uber.org/zap/@v/v1.28.0.mod
    basis: declared
id: "go.uber.org/zap"
name: "go.uber.org/zap"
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
    - url: https://github.com/uber-go/zap
      title: uber-go/zap repository description
      published: null
      accessed: 2026-12-03
      quote: Blazing fast, structured, leveled logging in Go.
    - url: https://pkg.go.dev/go.uber.org/zap@v1.28.0
      title: Go module publisher documentation
      published: null
      accessed: 2026-12-10
      quote: Package zap provides fast, structured, leveled logging.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/uber-go/zap
      title: uber-go/zap repository description
      published: null
      accessed: 2026-12-03
      quote: Blazing fast, structured, leveled logging in Go.
    - url: https://pkg.go.dev/go.uber.org/zap@v1.28.0
      title: Go module publisher documentation
      published: null
      accessed: 2026-12-10
      quote: Package zap provides fast, structured, leveled logging.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
