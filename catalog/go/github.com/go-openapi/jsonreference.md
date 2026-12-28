---
schema_version: 3
description: "This Go library implements JSON Reference for referring to values in JSON documents."
description_source: https://raw.githubusercontent.com/go-openapi/jsonreference/v1.0.5/README.md
latest_known_version: v1.0.5
latest_known_version_source: https://proxy.golang.org/github.com/go-openapi/jsonreference/@latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package parses and resolves JSON reference URLs without retrieving the documents.
aliases: []
registry: go/github.com/go-openapi/jsonreference
id: github.com/go-openapi/jsonreference
name: github.com/go-openapi/jsonreference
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
summary: The package parses and resolves JSON reference URLs without retrieving the documents.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/go-openapi/jsonreference
dependencies:
  - target: go/github.com/go-openapi/jsonpointer
    constraint: v1.0.5
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/jsonreference/@v/v1.0.5.mod
    basis: declared
  - target: go/github.com/go-openapi/testify/v2
    constraint: v2.9.1
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/jsonreference/@v/v1.0.5.mod
    basis: declared
---

The package parses and resolves JSON reference URLs without retrieving the documents.
