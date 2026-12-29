---
schema_version: 3
description: The sha1 crate provides a Rust implementation of the SHA-1 hash function.
description_source: https://raw.githubusercontent.com/RustCrypto/hashes/2f00175af936de46b3ddefe65c4de93cb4e876e4/sha1/README.md
latest_known_version: 0.11.0
latest_known_version_source: https://index.crates.io/sh/a1/sha1
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-28
applicability:
  value: not-applicable
  reason_code: symmetric-or-hash-only
  reason: The crate computes a digest without negotiating keys or implementing a public-key signature.
aliases: []
registry: crates/sha1
id: sha1
name: sha1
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
    - url: https://raw.githubusercontent.com/RustCrypto/hashes/2f00175af936de46b3ddefe65c4de93cb4e876e4/sha1/README.md
      title: sha1 0.11.0 README
      published: null
      accessed: 2026-12-28
      quote: Pure Rust implementation of the [SHA-1] cryptographic hash algorithm.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/RustCrypto/hashes/2f00175af936de46b3ddefe65c4de93cb4e876e4/sha1/README.md
      title: sha1 0.11.0 README
      published: null
      accessed: 2026-12-28
      quote: Pure Rust implementation of the [SHA-1] cryptographic hash algorithm.
summary: The hash function itself provides neither key exchange nor digital signatures.
last_verified: 2026-12-28
confidence: primary
upstream_url: https://github.com/RustCrypto/hashes
dependencies:
  - target: crates/cfg-if
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/sh/a1/sha1
    basis: declared
    phase: runtime
  - target: crates/cpufeatures
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/sh/a1/sha1
    basis: declared
    phase: runtime
  - target: crates/digest
    constraint: ^0.11
    usage: runtime
    source: https://index.crates.io/sh/a1/sha1
    basis: declared
    phase: runtime
  - target: crates/digest
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/sh/a1/sha1
    basis: declared
    phase: build
  - target: crates/hex-literal
    constraint: ^1
    usage: possible
    source: https://index.crates.io/sh/a1/sha1
    basis: declared
    phase: build
---

The hash function itself provides neither key exchange nor digital signatures.

This entry covers the Rust crate. A protocol that uses the digest requires a separate assessment.
