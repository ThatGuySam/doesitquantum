---
schema_version: 3
description: "go-internal makes selected internal Go tool packages available to other Go programs."
description_source: https://raw.githubusercontent.com/rogpeppe/go-internal/v1.16.0/README.md
latest_known_version: v1.16.0
latest_known_version_source: https://proxy.golang.org/github.com/rogpeppe/go-internal/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The module includes testscript tools that can invoke Go commands to fetch modules.
aliases: []
registry: go/github.com/rogpeppe/go-internal
id: github.com/rogpeppe/go-internal
name: github.com/rogpeppe/go-internal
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
summary: The module includes testscript tools that can invoke Go commands to fetch modules.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/rogpeppe/go-internal
dependencies:
  - target: go/golang.org/x/mod
    constraint: v0.21.0
    usage: runtime
    source: https://proxy.golang.org/github.com/rogpeppe/go-internal/@v/v1.16.0.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.26.0
    usage: runtime
    source: https://proxy.golang.org/github.com/rogpeppe/go-internal/@v/v1.16.0.mod
    basis: declared
  - target: go/golang.org/x/tools
    constraint: v0.26.0
    usage: runtime
    source: https://proxy.golang.org/github.com/rogpeppe/go-internal/@v/v1.16.0.mod
    basis: declared
---

The module includes testscript tools that can invoke Go commands to fetch modules.
