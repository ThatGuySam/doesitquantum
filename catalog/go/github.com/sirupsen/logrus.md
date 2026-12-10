---
schema_version: 3
description: Package logrus is a structured logger for Go, completely API compatible with the standard library logger.
description_source: https://pkg.go.dev/github.com/sirupsen/logrus
latest_known_version: v1.10.2
latest_known_version_source: https://proxy.golang.org/github.com/sirupsen/logrus/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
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
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/sirupsen/logrus"
      title: "sirupsen/logrus repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Structured, pluggable logging for Go."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/sirupsen/logrus"
      title: "sirupsen/logrus repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Structured, pluggable logging for Go."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
