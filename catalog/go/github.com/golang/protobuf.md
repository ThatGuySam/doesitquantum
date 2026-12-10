---
schema_version: 3
description: This module (github.com/golang/protobuf) contains Go bindings for protocol buffers.
description_source: https://pkg.go.dev/github.com/golang/protobuf
latest_known_version: v1.5.4
latest_known_version_source: https://proxy.golang.org/github.com/golang/protobuf/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented operation does not open network connections or use public keys.
aliases: []
registry: go/github.com/golang/protobuf
dependencies:
  - target: go/github.com/google/go-cmp
    constraint: v0.5.5
    usage: runtime
    source: https://proxy.golang.org/github.com/golang/protobuf/@v/v1.5.4.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.33.0
    usage: runtime
    source: https://proxy.golang.org/github.com/golang/protobuf/@v/v1.5.4.mod
    basis: declared
id: "github.com/golang/protobuf"
name: "github.com/golang/protobuf"
kind: "package"
ecosystem: "go"
vendor: "golang"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/golang/protobuf"
      title: "golang/protobuf repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go support for Google's protocol buffers"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/golang/protobuf"
      title: "golang/protobuf repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go support for Google's protocol buffers"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
