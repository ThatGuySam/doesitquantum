---
schema_version: 3
description: Package circl provides a collection of cryptographic primitives.
description_source: https://pkg.go.dev/github.com/cloudflare/circl
latest_known_version: v1.6.5
latest_known_version_source: https://proxy.golang.org/github.com/cloudflare/circl/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: go/github.com/cloudflare/circl
id: "github.com/cloudflare/circl"
name: "github.com/cloudflare/circl"
kind: "package"
ecosystem: "go"
vendor: "cloudflare"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "v1.4.0"
  algorithm: "ML-KEM"
  note: "Callers select the KEM explicitly. CIRCL added X25519MLKEM768 in v1.5.0 and X-Wing in v1.6.0."
  sources:
    - url: "https://github.com/cloudflare/circl/releases/tag/v1.4.0"
      title: "cloudflare/circl v1.4.0 release notes"
      published: "2024-08-20"
      accessed: "2026-12-03"
      quote: "New: ML-KEM compatible with FIPS-203."
    - url: "https://github.com/cloudflare/circl/releases/tag/v1.5.0"
      title: "CIRCL v1.5.0 hybrid KEM"
      published: null
      accessed: "2026-12-13"
      quote: "kem: add X25519MLKEM768 TLS hybrid KEM"
    - url: "https://github.com/cloudflare/circl/releases/tag/v1.6.0"
      title: "CIRCL v1.6.0 X-Wing release notes"
      published: null
      accessed: "2026-12-13"
      quote: "X-Wing: general-purpose hybrid post-quantum KEM"
    - url: "https://raw.githubusercontent.com/cloudflare/circl/v1.6.5/kem/schemes/schemes.go"
      title: "CIRCL key encapsulation scheme registry"
      published: null
      accessed: "2026-12-28"
      quote: "mlkem768.Scheme(),"
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "v1.5.0"
  algorithm: "ML-DSA"
  note: "Use the signing API explicitly. SLH-DSA was added in v1.6.2."
  sources:
    - url: "https://github.com/cloudflare/circl/releases/tag/v1.5.0"
      title: "cloudflare/circl v1.5.0 release notes"
      published: "2024-10-10"
      accessed: "2026-12-13"
      quote: "ML-DSA, Module-Lattice-based Digital Signature Algorithm."
    - url: "https://github.com/cloudflare/circl/releases/tag/v1.6.2"
      title: "CIRCL v1.6.2 release notes"
      published: null
      accessed: "2026-12-13"
      quote: "New SLH-DSA, improvements in ML-DSA for arm64."
    - url: "https://raw.githubusercontent.com/cloudflare/circl/v1.6.5/sign/schemes/schemes.go"
      title: "CIRCL signature scheme registry"
      published: null
      accessed: "2026-12-28"
      quote: "mldsa65.Scheme(),"
summary: "Select the desired KEM or signature scheme in CIRCL. Support in the library does not establish an application default."
last_verified: "2026-12-13"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://github.com/cloudflare/circl/releases/tag/v1.4.0
    title: cloudflare/circl v1.4.0 release notes
    published: '2024-08-20'
    accessed: '2026-12-03'
    quote: 'New: ML-KEM compatible with FIPS-203.'
    id: key-exchange-1
  - url: https://github.com/cloudflare/circl/releases/tag/v1.5.0
    title: cloudflare/circl v1.5.0 release notes
    published: '2024-10-10'
    accessed: '2026-12-13'
    quote: ML-DSA, Module-Lattice-based Digital Signature Algorithm.
    id: signatures-1
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/cloudflare/circl/v1.6.5/kem/schemes/schemes.go"
    title: "CIRCL key encapsulation scheme registry"
    published: null
    accessed: "2026-12-28"
    quote: "mlkem768.Scheme(),"
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/cloudflare/circl/v1.6.5/sign/schemes/schemes.go"
    title: "CIRCL signature scheme registry"
    published: null
    accessed: "2026-12-28"
    quote: "mldsa65.Scheme(),"
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: The Go application selects a CIRCL scheme such as ML-KEM-768 for key encapsulation or ML-DSA-65 for signing.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: Callers select the KEM explicitly. CIRCL added X25519MLKEM768 in v1.5.0 and X-Wing in v1.6.0.
        basis: primary
        since_version: v1.4.0
        algorithm: ML-KEM
        source_refs:
          - key-exchange-1
          - key-exchange-setup
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Use the signing API explicitly. SLH-DSA was added in v1.6.2.
        basis: primary
        since_version: v1.5.0
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: go/github.com/bwesterb/go-ristretto
    constraint: v1.2.4
    usage: runtime
    source: https://proxy.golang.org/github.com/cloudflare/circl/@v/v1.6.5.mod
    basis: declared
  - target: go/golang.org/x/crypto
    constraint: v0.54.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cloudflare/circl/@v/v1.6.5.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.47.0
    usage: runtime
    source: https://proxy.golang.org/github.com/cloudflare/circl/@v/v1.6.5.mod
    basis: declared
---

Select the desired KEM or signature scheme in CIRCL. Support in the library does not establish an application default.
