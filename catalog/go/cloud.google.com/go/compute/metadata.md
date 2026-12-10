---
schema_version: 3
description: null
description_source: null
latest_known_version: v0.10.0
latest_known_version_source: https://proxy.golang.org/cloud.google.com/go/compute/metadata/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The metadata client sends HTTP requests to the Compute Engine metadata service.
aliases: []
registry: go/cloud.google.com/go/compute/metadata
id: cloud.google.com/go/compute/metadata
name: cloud.google.com/go/compute/metadata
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
summary: The metadata client sends HTTP requests to the Compute Engine metadata service.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://github.com/googleapis/google-cloud-go
dependencies:
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/compute/metadata/@v/v0.10.0.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.46.0
    usage: runtime
    source: https://proxy.golang.org/cloud.google.com/go/compute/metadata/@v/v0.10.0.mod
    basis: declared
---

The metadata client sends HTTP requests to the Compute Engine metadata service.
