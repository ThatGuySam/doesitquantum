---
schema_version: 3
description: Package zerolog provides a lightweight logging library dedicated to JSON logging.
description_source: https://pkg.go.dev/github.com/rs/zerolog
latest_known_version: v1.35.1
latest_known_version_source: https://proxy.golang.org/github.com/rs/zerolog/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The logger formats records and writes them to the sink supplied by the caller.
aliases: []
registry: go/github.com/rs/zerolog
dependencies:
  - target: go/github.com/coreos/go-systemd/v22
    constraint: v22.7.0
    usage: runtime
    source: https://proxy.golang.org/github.com/rs/zerolog/@v/v1.35.1.mod
    basis: declared
  - target: go/github.com/mattn/go-colorable
    constraint: v0.1.14
    usage: runtime
    source: https://proxy.golang.org/github.com/rs/zerolog/@v/v1.35.1.mod
    basis: declared
  - target: go/github.com/pkg/errors
    constraint: v0.9.1
    usage: runtime
    source: https://proxy.golang.org/github.com/rs/zerolog/@v/v1.35.1.mod
    basis: declared
  - target: go/github.com/rs/xid
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/github.com/rs/zerolog/@v/v1.35.1.mod
    basis: declared
id: "github.com/rs/zerolog"
name: "github.com/rs/zerolog"
kind: "package"
ecosystem: "go"
vendor: "rs"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/rs/zerolog
      title: rs/zerolog repository description
      published: null
      accessed: 2026-12-03
      quote: Zero Allocation JSON Logger
    - url: https://raw.githubusercontent.com/rs/zerolog/v1.35.1/log.go
      title: Zerolog v1.35.1 output API
      published: null
      accessed: 2026-12-10
      quote: func New(w io.Writer) Logger
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/rs/zerolog
      title: rs/zerolog repository description
      published: null
      accessed: 2026-12-03
      quote: Zero Allocation JSON Logger
    - url: https://raw.githubusercontent.com/rs/zerolog/v1.35.1/log.go
      title: Zerolog v1.35.1 output API
      published: null
      accessed: 2026-12-10
      quote: func New(w io.Writer) Logger
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
