---
schema_version: 3
description: Google’s RPC module provides generated Go types for status codes, error details and request context.
description_source: https://raw.githubusercontent.com/googleapis/go-genproto/6871568f69e553e9279e6b66fdb07ab955fa452c/googleapis/rpc/status/status.pb.go
latest_known_version: v0.0.0-20261221170044-6871568f69e5
latest_known_version_source: https://proxy.golang.org/google.golang.org/genproto/googleapis/rpc/@latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: types-or-data-only
  reason: The generated protocol buffer types represent RPC data without opening network connections.
aliases: []
registry: go/google.golang.org/genproto/googleapis/rpc
id: google.golang.org/genproto/googleapis/rpc
name: google.golang.org/genproto/googleapis/rpc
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
  sources:
    - url: https://raw.githubusercontent.com/googleapis/go-genproto/6871568f69e553e9279e6b66fdb07ab955fa452c/googleapis/rpc/status/status.pb.go
      title: google.golang.org/genproto/googleapis/rpc v0.0.0-20261221170044-6871568f69e5 RPC status documentation
      published: null
      accessed: 2026-12-28
      quote: |-
        The `Status` type defines a logical error model that is suitable for
        // different programming environments, including REST APIs and RPC APIs.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/googleapis/go-genproto/6871568f69e553e9279e6b66fdb07ab955fa452c/googleapis/rpc/status/status.pb.go
      title: google.golang.org/genproto/googleapis/rpc v0.0.0-20261221170044-6871568f69e5 RPC status documentation
      published: null
      accessed: 2026-12-28
      quote: |-
        The `Status` type defines a logical error model that is suitable for
        // different programming environments, including REST APIs and RPC APIs.
summary: Representing RPC messages involves neither key exchange nor digital signatures.
last_verified: 2026-12-29
confidence: primary
upstream_url: https://github.com/googleapis/go-genproto
dependencies:
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/genproto/googleapis/rpc/@v/v0.0.0-20261221170044-6871568f69e5.mod
    basis: declared
---

Representing RPC messages involves neither key exchange nor digital signatures.

The module contains generated message types. Assess the RPC client and its transport separately.
