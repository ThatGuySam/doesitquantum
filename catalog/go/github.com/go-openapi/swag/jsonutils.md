---
schema_version: 3
description: The jsonutils package converts between JSON and Go data structures using serialization adapters.
description_source: https://raw.githubusercontent.com/go-openapi/swag/4369ad6a8582cef65154973091f1d9b0e9ccb2a9/jsonutils/doc.go
latest_known_version: v0.31.0
latest_known_version_source: https://proxy.golang.org/github.com/go-openapi/swag/jsonutils/@latest
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The built-in adapters serialize and deserialize JSON values locally.
aliases: []
registry: go/github.com/go-openapi/swag/jsonutils
id: github.com/go-openapi/swag/jsonutils
name: go-openapi swag jsonutils
kind: package
ecosystem: go
vendor: go-openapi
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  note: The reader converts supplied JSON into Go data structures.
  since_version: null
  algorithm: null
  sources:
    - url: https://raw.githubusercontent.com/go-openapi/swag/4369ad6a8582cef65154973091f1d9b0e9ccb2a9/jsonutils/json.go
      title: go-openapi JSON decoding v0.31.0
      published: null
      accessed: 2026-12-29
      quote: // ReadJSON unmarshals JSON data into a data structure.
    - url: https://raw.githubusercontent.com/go-openapi/swag/4369ad6a8582cef65154973091f1d9b0e9ccb2a9/jsonutils/adapters/stdlib/json/adapter.go
      title: go-openapi standard library adapter v0.31.0
      published: null
      accessed: 2026-12-29
      quote: |-
        // NewAdapter yields an [ifaces.Adapter] using the standard library.
        func NewAdapter(opts ...Option) *Adapter {
signatures:
  status: not-applicable
  note: The writer encodes the supplied data as JSON.
  since_version: null
  algorithm: null
  sources:
    - url: https://raw.githubusercontent.com/go-openapi/swag/4369ad6a8582cef65154973091f1d9b0e9ccb2a9/jsonutils/json.go
      title: go-openapi JSON encoding v0.31.0
      published: null
      accessed: 2026-12-29
      quote: |-
        // WriteJSON marshals a data structure as JSON.
        //
        // The difference with [json.Marshal] is that it may check among several alternatives
        // to do so.
    - url: https://raw.githubusercontent.com/go-openapi/swag/4369ad6a8582cef65154973091f1d9b0e9ccb2a9/jsonutils/adapters/stdlib/json/adapter.go
      title: go-openapi standard library adapter v0.31.0
      published: null
      accessed: 2026-12-29
      quote: |-
        // NewAdapter yields an [ifaces.Adapter] using the standard library.
        func NewAdapter(opts ...Option) *Adapter {
summary: The standard adapter uses Go’s JSON library. Applications can register other serializers and supply the data to process.
last_verified: 2026-12-29
confidence: primary
upstream_url: https://github.com/go-openapi/swag/tree/4369ad6a8582cef65154973091f1d9b0e9ccb2a9/jsonutils
dependencies:
  - target: go/github.com/go-openapi/swag/jsonutils/fixtures_test
    constraint: v0.31.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/swag/jsonutils/@v/v0.31.0.mod
    basis: declared
    phase: build
    scope: Imported only by module tests.
  - target: go/github.com/go-openapi/swag/pools
    constraint: v0.31.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/swag/jsonutils/@v/v0.31.0.mod
    basis: declared
    phase: runtime
  - target: go/github.com/go-openapi/swag/typeutils
    constraint: v0.31.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/swag/jsonutils/@v/v0.31.0.mod
    basis: declared
    phase: runtime
  - target: go/github.com/go-openapi/testify/v2
    constraint: v2.9.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/swag/jsonutils/@v/v0.31.0.mod
    basis: declared
    phase: build
    scope: Imported only by module tests.
---

The standard adapter uses Go’s JSON library. Applications can register other serializers and supply the data to process.
