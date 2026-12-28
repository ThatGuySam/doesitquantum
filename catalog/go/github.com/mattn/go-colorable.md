---
schema_version: 3
description: "go-colorable supports colored terminal output from Go programs on Windows."
description_source: https://raw.githubusercontent.com/mattn/go-colorable/v0.1.16/README.md
latest_known_version: v0.1.16
latest_known_version_source: https://proxy.golang.org/github.com/mattn/go-colorable/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Coloured console writer for Windows.
aliases: []
registry: go/github.com/mattn/go-colorable
id: github.com/mattn/go-colorable
name: github.com/mattn/go-colorable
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
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Coloured console writer for Windows.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/mattn/go-colorable
dependencies:
  - target: go/github.com/mattn/go-isatty
    constraint: v0.0.20
    usage: runtime
    source: https://proxy.golang.org/github.com/mattn/go-colorable/@v/v0.1.16.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.29.0
    usage: runtime
    source: https://proxy.golang.org/github.com/mattn/go-colorable/@v/v0.1.16.mod
    basis: declared
---

Coloured console writer for Windows.
