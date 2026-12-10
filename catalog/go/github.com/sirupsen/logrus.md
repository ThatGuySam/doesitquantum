---
schema_version: 3
description: Package logrus is a structured logger for Go, completely API compatible with the standard library logger.
description_source: https://pkg.go.dev/github.com/sirupsen/logrus
latest_known_version: v1.10.2
latest_known_version_source: https://proxy.golang.org/github.com/sirupsen/logrus/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Logrus formats logs and passes them to a caller-selected writer or hook.
aliases: []
registry: go/github.com/sirupsen/logrus
dependencies:
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/github.com/sirupsen/logrus/@v/v1.10.2.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.13.0
    usage: runtime
    source: https://proxy.golang.org/github.com/sirupsen/logrus/@v/v1.10.2.mod
    basis: declared
id: "github.com/sirupsen/logrus"
name: "github.com/sirupsen/logrus"
kind: "package"
ecosystem: "go"
vendor: "sirupsen"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/sirupsen/logrus
      title: sirupsen/logrus repository description
      published: null
      accessed: 2026-12-03
      quote: Structured, pluggable logging for Go.
    - url: https://raw.githubusercontent.com/sirupsen/logrus/v1.10.2/README.md
      title: go/github.com/sirupsen/logrus · upstream operation
      published: null
      accessed: 2026-12-10
      quote: You could set this to any
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/sirupsen/logrus
      title: sirupsen/logrus repository description
      published: null
      accessed: 2026-12-03
      quote: Structured, pluggable logging for Go.
    - url: https://raw.githubusercontent.com/sirupsen/logrus/v1.10.2/README.md
      title: go/github.com/sirupsen/logrus · upstream operation
      published: null
      accessed: 2026-12-10
      quote: You could set this to any
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
