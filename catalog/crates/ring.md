---
schema_version: 3
description: The ring crate provides Rust modules for message digests and digital signatures.
description_source: https://raw.githubusercontent.com/briansmith/ring/2723abbca9e83347d82b056d5b239c6604f786df/src/lib.rs
latest_known_version: 0.17.14
latest_known_version_source: https://crates.io/api/v1/crates/ring
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/ring
id: "ring"
name: "ring"
kind: "package"
ecosystem: "crates"
vendor: "briansmith"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: not-pq
  since_version: null
  algorithm: X25519, P-256, P-384
  note: ring exposes X25519 and ECDH on P-256 and P-384. Rustls 0.23.35 offers all three by default when its ring provider is selected.
  sources:
    - url: https://docs.rs/ring/latest/ring/agreement/index.html
      title: docs.rs · index.html
      published: null
      accessed: 2026-12-03
      quote: X25519
    - url: https://github.com/briansmith/ring/issues/1685
      title: Closed upstream tracker
      published: 2023-10-02
      accessed: 2026-12-03
      quote: Add Kyber
    - url: https://raw.githubusercontent.com/rustls/rustls/v/0.23.35/rustls/src/crypto/ring/mod.rs
      title: Rustls 0.23.35 default ring key exchange groups
      published: null
      accessed: 2026-12-10
      quote: "&[kx_group::X25519, kx_group::SECP256R1, kx_group::SECP384R1];"
signatures:
  status: not-pq
  since_version: null
  algorithm: ECDSA, Ed25519, RSA
  note: The ring API supports ECDSA, Ed25519 and RSA including PSS and PKCS#1 v1.5. Rustls 0.23.35 uses these families for TLS verification when its ring provider is selected.
  sources:
    - url: https://docs.rs/ring/latest/ring/signature/index.html
      title: docs.rs · index.html
      published: null
      accessed: 2026-12-03
      quote: ECDSA_*_ASN1
    - url: https://docs.rs/ring/0.17.14/ring/signature/index.html
      title: ring 0.17.14 signature algorithms
      published: null
      accessed: 2026-12-10
      quote: Signing and verifying with Ed25519
    - url: https://raw.githubusercontent.com/rustls/rustls/v/0.23.35/rustls/src/crypto/ring/mod.rs
      title: Rustls 0.23.35 ring signature verification schemes
      published: null
      accessed: 2026-12-10
      quote: (SignatureScheme::ED25519, &[webpki_algs::ED25519]),
summary: "The ring crate supports X25519 and ECDH on P-256 or P-384 for key agreement. Its signature APIs cover ECDSA, Ed25519 and RSA."
last_verified: "2026-12-13"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://docs.rs/ring/latest/ring/agreement/index.html
    title: docs.rs · index.html
    published: null
    accessed: '2026-12-03'
    quote: X25519
    id: key-exchange-1
  - url: https://github.com/briansmith/ring/issues/1685
    title: Closed upstream tracker
    published: '2023-10-02'
    accessed: '2026-12-03'
    quote: Add Kyber
    id: key-exchange-2
  - url: https://docs.rs/ring/latest/ring/signature/index.html
    title: docs.rs · index.html
    published: null
    accessed: '2026-12-03'
    quote: ECDSA_*_ASN1
    id: signatures-1
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: The application uses ring for local key agreement or signature operations.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: The agreement API documents classical curve algorithms.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: local
        capability: signatures
        status: not-pq
        note: The signature module lists RSA, ECDSA and Ed25519.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: crates/cc
    constraint: ^1.2.8
    usage: possible
    source: https://index.crates.io/ri/ng/ring
    basis: declared
    phase: build
  - target: crates/cfg-if
    constraint: ^1.0.0
    usage: runtime
    source: https://index.crates.io/ri/ng/ring
    basis: declared
    phase: runtime
  - target: crates/getrandom
    constraint: ^0.2.10
    usage: runtime
    source: https://index.crates.io/ri/ng/ring
    basis: declared
    phase: runtime
  - target: crates/libc
    constraint: ^0.2.148
    usage: possible
    source: https://index.crates.io/ri/ng/ring
    basis: declared
    phase: build
  - target: crates/libc
    constraint: ^0.2.148
    usage: possible
    source: https://index.crates.io/ri/ng/ring
    basis: declared
    phase: runtime
  - target: crates/libc
    constraint: ^0.2.155
    usage: possible
    source: https://index.crates.io/ri/ng/ring
    basis: declared
    phase: runtime
  - target: crates/untrusted
    constraint: ^0.9
    usage: runtime
    source: https://index.crates.io/ri/ng/ring
    basis: declared
    phase: runtime
  - target: crates/wasm-bindgen-test
    constraint: ^0.3.37
    usage: possible
    source: https://index.crates.io/ri/ng/ring
    basis: declared
    phase: build
  - target: crates/windows-sys
    constraint: ^0.52
    usage: possible
    source: https://index.crates.io/ri/ng/ring
    basis: declared
    phase: runtime
---

The ring crate supports X25519 and ECDH on P-256 or P-384 for key agreement. Its signature APIs cover ECDSA, Ed25519 and RSA.
