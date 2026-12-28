---
schema_version: 3
description: "Staticcheck analyzes Go code for bugs and suggests simplifications."
description_source: https://raw.githubusercontent.com/dominikh/go-tools/v0.8.2/README.md
latest_known_version: v0.8.2
latest_known_version_source: https://proxy.golang.org/honnef.co/go/tools/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Staticcheck loads packages through Go tooling that can fetch missing modules.
aliases: []
registry: go/honnef.co/go/tools
id: honnef.co/go/tools
name: honnef.co/go/tools
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Staticcheck loads packages through Go tooling that can fetch missing modules.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/dominikh/go-tools
dependencies:
  - target: go/github.com/BurntSushi/toml
    constraint: v1.4.1-0.20240526193622-a339e1f7089c
    usage: runtime
    source: https://proxy.golang.org/honnef.co/go/tools/@v/v0.8.2.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/honnef.co/go/tools/@v/v0.8.2.mod
    basis: declared
  - target: go/golang.org/x/exp
    constraint: v0.0.0-20231110203233-9a3e6036ecaa
    usage: runtime
    source: https://proxy.golang.org/honnef.co/go/tools/@v/v0.8.2.mod
    basis: declared
  - target: go/golang.org/x/exp/typeparams
    constraint: v0.0.0-20231108232855-2478ac86f678
    usage: runtime
    source: https://proxy.golang.org/honnef.co/go/tools/@v/v0.8.2.mod
    basis: declared
  - target: go/golang.org/x/mod
    constraint: v0.41.0
    usage: runtime
    source: https://proxy.golang.org/honnef.co/go/tools/@v/v0.8.2.mod
    basis: declared
  - target: go/golang.org/x/sync
    constraint: v0.23.0
    usage: runtime
    source: https://proxy.golang.org/honnef.co/go/tools/@v/v0.8.2.mod
    basis: declared
  - target: go/golang.org/x/tools
    constraint: v0.51.0
    usage: runtime
    source: https://proxy.golang.org/honnef.co/go/tools/@v/v0.8.2.mod
    basis: declared
  - target: go/golang.org/x/tools/go/expect
    constraint: v0.1.1-deprecated
    usage: runtime
    source: https://proxy.golang.org/honnef.co/go/tools/@v/v0.8.2.mod
    basis: declared
---

Staticcheck loads packages through Go tooling that can fetch missing modules.
