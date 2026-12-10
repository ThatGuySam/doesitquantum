---
schema_version: 3
description: Package tls partially implements TLS 1.2, as specified in RFC 5246, and TLS 1.3, as specified in RFC 8446.
description_source: https://pkg.go.dev/github.com/refraction-networking/utls
latest_known_version: v1.8.2
latest_known_version_source: https://proxy.golang.org/github.com/refraction-networking/utls/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: go/github.com/refraction-networking/utls
id: "github.com/refraction-networking/utls"
name: "github.com/refraction-networking/utls"
kind: "package"
ecosystem: "go"
vendor: "refraction-networking"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "v1.7.0"
  algorithm: "X25519MLKEM768"
  note: "Uses profiles that advertise the ML-KEM group, including Chrome 131."
  sources:
    - url: "https://github.com/refraction-networking/utls/releases/tag/v1.7.0"
      title: "refraction-networking/utls v1.7.0 release notes"
      published: "2025-04-20"
      accessed: "2026-12-03"
      quote: "Add Chrome 131 parrot and ML-KEM support"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Check TLS certificate authentication."
  sources:
    - url: "https://github.com/refraction-networking/utls"
      title: "refraction-networking/utls repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Fork of the Go standard TLS library, providing low-level access to the ClientHello for mimicry purposes."
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/refraction-networking/utls/releases/tag/v1.7.0
    title: refraction-networking/utls v1.7.0 release notes
    published: '2025-04-20'
    accessed: '2026-12-03'
    quote: Add Chrome 131 parrot and ML-KEM support
    id: key-exchange-1
  - url: https://github.com/refraction-networking/utls
    title: refraction-networking/utls repository description
    published: null
    accessed: '2026-12-03'
    quote: Fork of the Go standard TLS library, providing low-level access to the ClientHello for mimicry purposes.
    id: signatures-1
scopes:
  - id: tls
    label: uTLS outbound ClientHello profiles
    operation: tls
    plane: data
    applies_when: The selected uTLS fingerprint profile and configuration, with a compatible server. Profiles can offer different groups.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Uses profiles that advertise the ML-KEM group, including Chrome 131.
        basis: primary
        since_version: v1.7.0
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: go/github.com/andybalholm/brotli
    constraint: v1.0.6
    usage: runtime
    source: https://proxy.golang.org/github.com/refraction-networking/utls/@v/v1.8.2.mod
    basis: declared
  - target: go/github.com/klauspost/compress
    constraint: v1.17.4
    usage: runtime
    source: https://proxy.golang.org/github.com/refraction-networking/utls/@v/v1.8.2.mod
    basis: declared
  - target: go/golang.org/x/crypto
    constraint: v0.36.0
    usage: runtime
    source: https://proxy.golang.org/github.com/refraction-networking/utls/@v/v1.8.2.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.38.0
    usage: runtime
    source: https://proxy.golang.org/github.com/refraction-networking/utls/@v/v1.8.2.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.31.0
    usage: runtime
    source: https://proxy.golang.org/github.com/refraction-networking/utls/@v/v1.8.2.mod
    basis: declared
---

Check the recorded algorithm, minimum version and provider for the feature you use.
