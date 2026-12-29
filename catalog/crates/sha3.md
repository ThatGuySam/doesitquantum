---
schema_version: 3
description: The sha3 crate provides SHA-3 hash functions for Rust.
description_source: https://raw.githubusercontent.com/RustCrypto/hashes/0bdea4f919f86c17f75c6177567520010fedb735/sha3/README.md
latest_known_version: 0.12.0
latest_known_version_source: https://index.crates.io/sh/a3/sha3
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: symmetric-or-hash-only
  reason: The crate computes hash values on local input.
aliases: []
registry: crates/sha3
id: sha3
name: sha3
kind: package
ecosystem: crates
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/RustCrypto/hashes/0bdea4f919f86c17f75c6177567520010fedb735/sha3/README.md
      title: sha3 0.12.0 README
      published: null
      accessed: 2026-12-28
      quote: Implementation of the [SHA-3] family of cryptographic hash algorithms.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/RustCrypto/hashes/0bdea4f919f86c17f75c6177567520010fedb735/sha3/README.md
      title: sha3 0.12.0 README
      published: null
      accessed: 2026-12-28
      quote: Implementation of the [SHA-3] family of cryptographic hash algorithms.
summary: Hashing data involves neither key exchange nor digital signing.
last_verified: 2026-12-29
confidence: primary
upstream_url: https://github.com/RustCrypto/hashes
dependencies:
  - target: crates/digest
    constraint: ^0.11
    usage: runtime
    source: https://index.crates.io/sh/a3/sha3
    basis: declared
    phase: runtime
  - target: crates/digest
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/sh/a3/sha3
    basis: declared
    phase: build
  - target: crates/hex-literal
    constraint: ^1
    usage: possible
    source: https://index.crates.io/sh/a3/sha3
    basis: declared
    phase: build
  - target: crates/keccak
    constraint: ^0.2
    usage: runtime
    source: https://index.crates.io/sh/a3/sha3
    basis: declared
    phase: runtime
  - target: crates/sponge-cursor
    constraint: ^0.1
    usage: runtime
    source: https://index.crates.io/sh/a3/sha3
    basis: declared
    phase: runtime
---

Hashing data involves neither key exchange nor digital signing.

This entry covers the hash functions. The publisher distributes SHAKE separately.
