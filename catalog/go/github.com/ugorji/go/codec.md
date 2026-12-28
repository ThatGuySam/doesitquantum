---
schema_version: 3
description: "This Go library encodes and decodes data in formats including MessagePack, CBOR and JSON."
description_source: https://raw.githubusercontent.com/ugorji/go/codec/v1.3.2/codec/README.md
latest_known_version: v1.3.2
latest_known_version_source: https://proxy.golang.org/github.com/ugorji/go/codec/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package serializes data in formats such as MessagePack and CBOR using caller-supplied streams.
aliases: []
registry: go/github.com/ugorji/go/codec
id: github.com/ugorji/go/codec
name: github.com/ugorji/go/codec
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
summary: The package serializes data in formats such as MessagePack and CBOR using caller-supplied streams.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/ugorji/go
dependencies:
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/github.com/ugorji/go/codec/@v/v1.3.2.mod
    basis: declared
---

The package serializes data in formats such as MessagePack and CBOR using caller-supplied streams.
