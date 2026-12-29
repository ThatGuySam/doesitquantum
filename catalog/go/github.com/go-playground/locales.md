---
schema_version: 3
description: "This library provides locale data and plural rules for Go applications."
description_source: https://raw.githubusercontent.com/go-playground/locales/v0.14.2/README.md
latest_known_version: v0.14.2
latest_known_version_source: https://proxy.golang.org/github.com/go-playground/locales/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package provides local language and locale data.
aliases: []
registry: go/github.com/go-playground/locales
id: github.com/go-playground/locales
name: github.com/go-playground/locales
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
summary: The package provides local language and locale data.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/go-playground/locales
dependencies:
  - target: go/golang.org/x/text
    constraint: v0.3.8
    usage: runtime
    source: https://proxy.golang.org/github.com/go-playground/locales/@v/v0.14.2.mod
    basis: declared
    relationship: context
    scope: The locale generator decodes CLDR data from the local data/core directory.
---

The package provides local language and locale data.
