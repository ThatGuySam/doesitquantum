---
schema_version: 3
description: Package automaxprocs automatically sets GOMAXPROCS to match the Linux container CPU quota, if any.
description_source: https://pkg.go.dev/go.uber.org/automaxprocs
latest_known_version: v1.6.0
latest_known_version_source: https://proxy.golang.org/go.uber.org/automaxprocs/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Sets GOMAXPROCS from local cgroup quota.
aliases: []
registry: go/go.uber.org/automaxprocs
id: go.uber.org/automaxprocs
name: go.uber.org/automaxprocs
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
summary: Sets GOMAXPROCS from local cgroup quota.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/uber-go/automaxprocs
dependencies:
  - target: go/github.com/prashantv/gostub
    constraint: v1.1.0
    usage: runtime
    source: https://proxy.golang.org/go.uber.org/automaxprocs/@v/v1.6.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.7.1
    usage: runtime
    source: https://proxy.golang.org/go.uber.org/automaxprocs/@v/v1.6.0.mod
    basis: declared
---

Sets GOMAXPROCS from local cgroup quota.
