---
schema_version: 3
description: Package zap provides fast, structured, leveled logging.
description_source: https://pkg.go.dev/go.uber.org/zap
latest_known_version: v1.28.0
latest_known_version_source: https://proxy.golang.org/go.uber.org/zap/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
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
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/uber-go/zap"
      title: "uber-go/zap repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Blazing fast, structured, leveled logging in Go."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/uber-go/zap"
      title: "uber-go/zap repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Blazing fast, structured, leveled logging in Go."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
