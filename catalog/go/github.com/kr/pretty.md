---
schema_version: 3
description: Package pretty provides pretty-printing for Go values.
description_source: https://packages.ecosyste.ms/api/v1/registries/proxy.golang.org/packages?sort=dependent_packages_count&order=desc&per_page=100&page=1
latest_known_version: v0.3.1
latest_known_version_source: https://proxy.golang.org/github.com/kr/pretty/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented scope is local or type-only and supplies no indication of network requests.
aliases: []
registry: go/github.com/kr/pretty
id: github.com/kr/pretty
name: github.com/kr/pretty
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
upstream_url: https://github.com/kr/pretty
dependencies:
  - target: go/github.com/kr/text
    constraint: v0.2.0
    usage: runtime
    source: https://proxy.golang.org/github.com/kr/pretty/@v/v0.3.1.mod
    basis: declared
  - target: go/github.com/rogpeppe/go-internal
    constraint: v1.9.0
    usage: runtime
    source: https://proxy.golang.org/github.com/kr/pretty/@v/v0.3.1.mod
    basis: declared
    relationship: context
    scope: The formatter uses fmtsort to order map entries before printing them.
---

The documented scope is local or type-only and supplies no indication of network requests.
