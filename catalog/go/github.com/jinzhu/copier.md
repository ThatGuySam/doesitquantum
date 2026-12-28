---
schema_version: 3
description: Copier copies data between Go structs, slices and maps.
description_source: https://raw.githubusercontent.com/jinzhu/copier/v0.4.0/README.md
latest_known_version: v0.4.0
latest_known_version_source: https://proxy.golang.org/github.com/jinzhu/copier/@latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-28
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Copier uses reflection to copy values in memory without a network connection or public-key operation.
aliases: []
registry: go/github.com/jinzhu/copier
id: github.com/jinzhu/copier
name: github.com/jinzhu/copier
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
summary: Copying Go values in memory involves neither key exchange nor signing.
last_verified: 2026-12-28
confidence: primary
upstream_url: https://github.com/jinzhu/copier
dependencies: []
---

Copying Go values in memory involves neither key exchange nor signing.

The [copy implementation](https://raw.githubusercontent.com/jinzhu/copier/v0.4.0/copier.go) works on caller-provided values. Application methods and custom converters are outside this assessment.
