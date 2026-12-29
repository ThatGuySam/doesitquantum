---
schema_version: 3
description: "GoMock provides a mocking framework for Go tests."
description_source: https://raw.githubusercontent.com/uber-go/mock/v0.6.0/README.md
latest_known_version: v0.6.0
latest_known_version_source: https://proxy.golang.org/go.uber.org/mock/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented scope is local or type-only and supplies no indication of network requests.
aliases: []
registry: go/go.uber.org/mock
id: go.uber.org/mock
name: go.uber.org/mock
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
summary: The documented scope is local or type-only and supplies no indication of network requests.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/uber/mock
dependencies:
  - target: go/github.com/stretchr/testify
    constraint: v1.9.0
    usage: runtime
    source: https://proxy.golang.org/go.uber.org/mock/@v/v0.6.0.mod
    basis: declared
  - target: go/golang.org/x/mod
    constraint: v0.27.0
    usage: runtime
    source: https://proxy.golang.org/go.uber.org/mock/@v/v0.6.0.mod
    basis: declared
    relationship: context
    scope: Mockgen reads the module path from a go.mod file.
  - target: go/golang.org/x/tools
    constraint: v0.36.0
    usage: runtime
    source: https://proxy.golang.org/go.uber.org/mock/@v/v0.6.0.mod
    basis: declared
    relationship: context
    scope: Mockgen reads package metadata and export data and formats imports in generated Go files.
---

The documented scope is local or type-only and supplies no indication of network requests.
