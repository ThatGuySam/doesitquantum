---
schema_version: 3
description: Package tls partially implements TLS 1.2, as specified in RFC 5246, and TLS 1.3, as specified in RFC 8446.
description_source: https://pkg.go.dev/github.com/refraction-networking/utls
latest_known_version: v1.8.2
latest_known_version_source: https://proxy.golang.org/github.com/refraction-networking/utls/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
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
  requires: [setting]
  since_version: "v1.7.0"
  algorithm: "X25519MLKEM768"
  note: "Uses profiles that advertise the ML-KEM group, including Chrome 131."
  sources:
    - url: "https://github.com/refraction-networking/utls/releases/tag/v1.7.0"
      title: "refraction-networking/utls v1.7.0 release notes"
      published: "2025-04-20"
      accessed: "2026-12-03"
      quote: "Add Chrome 131 parrot and ML-KEM support"
    - url: "https://raw.githubusercontent.com/refraction-networking/utls/v1.8.2/u_parrots.go"
      title: "uTLS Chrome 131 key share selection"
      published: null
      accessed: "2026-12-28"
      quote: "{Group: X25519MLKEM768},"
    - url: "https://raw.githubusercontent.com/refraction-networking/utls/v1.8.2/u_parrots.go"
      title: "uTLS profile selector"
      published: null
      accessed: "2026-12-28"
      quote: "case HelloChrome_131:"
signatures:
  status: not-pq
  since_version: null
  algorithm: RSA, ECDSA, Ed25519
  note: The v1.8.2 TLS signature implementation accepts RSA, ECDSA and Ed25519 schemes. A custom ClientHello can advertise a different list, but the built-in signature dispatch rejects unsupported schemes.
  sources:
    - id: search-20261210-signatures-1
      url: https://raw.githubusercontent.com/refraction-networking/utls/v1.8.2/auth.go
      title: raw.githubusercontent.com · v1.8.2/auth.go
      published: null
      accessed: 2026-12-11
      quote: "case PKCS1WithSHA1, PKCS1WithSHA256, PKCS1WithSHA384, PKCS1WithSHA512:"
    - id: search-20261210-signatures-2
      url: https://raw.githubusercontent.com/refraction-networking/utls/v1.8.2/auth.go
      title: raw.githubusercontent.com · v1.8.2/auth.go
      published: null
      accessed: 2026-12-11
      quote: "case Ed25519:"
    - id: search-20261210-signatures-3
      url: https://raw.githubusercontent.com/refraction-networking/utls/v1.8.2/auth.go
      title: raw.githubusercontent.com · v1.8.2/auth.go
      published: null
      accessed: 2026-12-11
      quote: "unsupported signature algorithm: %v"
    - id: search-20261210-signatures-4
      url: https://raw.githubusercontent.com/refraction-networking/utls/v1.8.2/defaults.go
      title: raw.githubusercontent.com · v1.8.2/defaults.go
      published: null
      accessed: 2026-12-11
      quote: var defaultSupportedSignatureAlgorithms = []SignatureScheme{
summary: uTLS v1.8.2 can offer hybrid ML-KEM through profiles such as Chrome 131. Its TLS signature schemes remain classical.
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
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/refraction-networking/utls/v1.8.2/u_parrots.go"
    title: "uTLS Chrome 131 key share selection"
    published: null
    accessed: "2026-12-28"
    quote: "{Group: X25519MLKEM768},"
  - id: "key-exchange-setup-2"
    url: "https://raw.githubusercontent.com/refraction-networking/utls/v1.8.2/u_parrots.go"
    title: "uTLS profile selector"
    published: null
    accessed: "2026-12-28"
    quote: "case HelloChrome_131:"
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
          - key-exchange-setup
          - key-exchange-setup-2
      - role: client
        capability: signatures
        status: not-pq
        note: The v1.8.2 TLS signature implementation accepts RSA, ECDSA and Ed25519 schemes. A custom ClientHello can advertise a different list, but the built-in signature dispatch rejects unsupported schemes.
        basis: primary
        since_version: null
        algorithm: RSA, ECDSA, Ed25519
        source_refs:
          - search-20261210-signatures-1
          - search-20261210-signatures-2
          - search-20261210-signatures-3
          - search-20261210-signatures-4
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

uTLS v1.8.2 can offer hybrid ML-KEM through profiles such as Chrome 131. Its TLS signature schemes remain classical.
