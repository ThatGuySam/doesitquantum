---
schema_version: 3
description: This project hosts the Go implementation for protocol buffers.
description_source: https://pkg.go.dev/google.golang.org/protobuf
latest_known_version: v1.36.12
latest_known_version_source: https://proxy.golang.org/google.golang.org/protobuf/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented operation does not open network connections or use public keys.
aliases: []
registry: go/google.golang.org/protobuf
dependencies:
  - target: go/github.com/golang/protobuf
    constraint: v1.5.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/protobuf/@v/v1.36.12.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/google.golang.org/protobuf/@v/v1.36.12.mod
    basis: declared
id: "google.golang.org/protobuf"
name: "google.golang.org/protobuf"
kind: "package"
ecosystem: "go"
vendor: "protocolbuffers"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/protocolbuffers/protobuf-go"
      title: "protocolbuffers/protobuf-go repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go support for Google's protocol buffers"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/protocolbuffers/protobuf-go"
      title: "protocolbuffers/protobuf-go repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go support for Google's protocol buffers"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
