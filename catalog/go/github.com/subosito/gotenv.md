---
schema_version: 3
description: Package gotenv provides functionality to dynamically load the environment variables.
description_source: https://packages.ecosyste.ms/api/v1/registries/proxy.golang.org/packages?sort=dependent_packages_count&order=desc&per_page=100&page=1
latest_known_version: v1.6.0
latest_known_version_source: https://proxy.golang.org/github.com/subosito/gotenv/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package parses local dotenv files and loads environment variables.
aliases: []
registry: go/github.com/subosito/gotenv
id: github.com/subosito/gotenv
name: github.com/subosito/gotenv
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
summary: The package parses local dotenv files and loads environment variables.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/subosito/gotenv
dependencies:
  - target: go/github.com/stretchr/testify
    constraint: v1.7.5
    usage: runtime
    source: https://proxy.golang.org/github.com/subosito/gotenv/@v/v1.6.0.mod
    basis: declared
  - target: go/golang.org/x/text
    constraint: v0.12.0
    usage: runtime
    source: https://proxy.golang.org/github.com/subosito/gotenv/@v/v1.6.0.mod
    basis: declared
    relationship: context
    scope: The parser decodes Unicode text using the byte order mark in the input.
---

The package parses local dotenv files and loads environment variables.
