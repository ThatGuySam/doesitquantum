---
schema_version: 3
description: The Moby term package gives Go programs access to terminal state and window dimensions.
description_source: https://raw.githubusercontent.com/moby/term/6c1b69fecbac2753dcaf18718a7e9f9093c3760d/README.md
latest_known_version: v0.5.2
latest_known_version_source: https://proxy.golang.org/github.com/moby/term/@latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package reads and changes local terminal settings.
aliases: []
registry: go/github.com/moby/term
id: github.com/moby/term
name: github.com/moby/term
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/moby/term/6c1b69fecbac2753dcaf18718a7e9f9093c3760d/README.md
      title: github.com/moby/term v0.5.2 README
      published: null
      accessed: 2026-12-28
      quote: term provides structures and helper functions to work with terminal (state, sizes).
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/moby/term/6c1b69fecbac2753dcaf18718a7e9f9093c3760d/README.md
      title: github.com/moby/term v0.5.2 README
      published: null
      accessed: 2026-12-28
      quote: term provides structures and helper functions to work with terminal (state, sizes).
summary: Managing terminal settings involves neither key exchange nor digital signing.
last_verified: 2026-12-29
confidence: primary
upstream_url: https://github.com/moby/term
dependencies:
  - target: go/github.com/Azure/go-ansiterm
    constraint: v0.0.0-20250102033503-faa5f7b0171c
    usage: runtime
    source: https://proxy.golang.org/github.com/moby/term/@v/v0.5.2.mod
    basis: declared
  - target: go/github.com/creack/pty
    constraint: v1.1.18
    usage: runtime
    source: https://proxy.golang.org/github.com/moby/term/@v/v0.5.2.mod
    basis: declared
    phase: build
  - target: go/golang.org/x/sys
    constraint: v0.1.0
    usage: runtime
    source: https://proxy.golang.org/github.com/moby/term/@v/v0.5.2.mod
    basis: declared
---

Managing terminal settings involves neither key exchange nor digital signing.

This entry covers terminal controls. An application can use a separate transport to communicate with remote systems.
