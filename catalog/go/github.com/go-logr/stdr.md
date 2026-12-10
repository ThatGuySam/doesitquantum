---
schema_version: 3
description: Package stdr implements github.com/go-logr/logr.Logger in terms of Go's standard log package.
description_source: https://packages.ecosyste.ms/api/v1/registries/proxy.golang.org/packages?sort=dependent_packages_count&order=desc&per_page=100&page=2
latest_known_version: v1.2.2
latest_known_version_source: https://proxy.golang.org/github.com/go-logr/stdr/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package adapts the Go standard logger to the logr interface.
aliases: []
registry: go/github.com/go-logr/stdr
id: github.com/go-logr/stdr
name: github.com/go-logr/stdr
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
summary: The package adapts the Go standard logger to the logr interface.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/go-logr/stdr
dependencies:
  - target: go/github.com/go-logr/logr
    constraint: v1.2.2
    usage: runtime
    source: https://proxy.golang.org/github.com/go-logr/stdr/@v/v1.2.2.mod
    basis: declared
---

The package adapts the Go standard logger to the logr interface.
