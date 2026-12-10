---
schema_version: 3
description: null
description_source: null
latest_known_version: v0.44.0
latest_known_version_source: https://proxy.golang.org/golang.org/x/mod/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: build-time-only
  reason: The module provides local Go module tooling and can verify signed notes from a caller-supplied checksum database.
aliases: []
registry: go/golang.org/x/mod
id: golang.org/x/mod
name: golang.org/x/mod
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: yes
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
summary: The module provides local Go module tooling and can verify signed notes from a caller-supplied checksum database.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://go.googlesource.com/mod
dependencies:
  - target: go/golang.org/x/tools
    constraint: v0.53.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/mod/@v/v0.44.0.mod
    basis: declared
---

The module provides local Go module tooling and can verify signed notes from a caller-supplied checksum database.
