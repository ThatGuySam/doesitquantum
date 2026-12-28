---
schema_version: 3
description: "This library adds structured key-value logging to Go applications."
description_source: https://raw.githubusercontent.com/hashicorp/go-hclog/v1.6.3/README.md
latest_known_version: v1.6.3
latest_known_version_source: https://proxy.golang.org/github.com/hashicorp/go-hclog/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package formats and writes structured logs to a caller-configured writer.
aliases: []
registry: go/github.com/hashicorp/go-hclog
id: github.com/hashicorp/go-hclog
name: github.com/hashicorp/go-hclog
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
summary: The package formats and writes structured logs to a caller-configured writer.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/hashicorp/go-hclog
dependencies:
  - target: go/github.com/fatih/color
    constraint: v1.13.0
    usage: runtime
    source: https://proxy.golang.org/github.com/hashicorp/go-hclog/@v/v1.6.3.mod
    basis: declared
  - target: go/github.com/mattn/go-colorable
    constraint: v0.1.12
    usage: runtime
    source: https://proxy.golang.org/github.com/hashicorp/go-hclog/@v/v1.6.3.mod
    basis: declared
  - target: go/github.com/mattn/go-isatty
    constraint: v0.0.14
    usage: runtime
    source: https://proxy.golang.org/github.com/hashicorp/go-hclog/@v/v1.6.3.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.7.2
    usage: runtime
    source: https://proxy.golang.org/github.com/hashicorp/go-hclog/@v/v1.6.3.mod
    basis: declared
---

The package formats and writes structured logs to a caller-configured writer.
