---
schema_version: 3
description: The shake crate provides SHAKE extendable-output functions for Rust.
description_source: https://raw.githubusercontent.com/RustCrypto/XOFs/8f3e56dc4e197b8adbc3d5a9ed109e326d6b159c/shake/README.md
latest_known_version: 0.1.0
latest_known_version_source: https://index.crates.io/sh/ak/shake
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: symmetric-or-hash-only
  reason: The library processes local input to produce a digest of the requested length.
aliases: []
registry: crates/shake
id: shake
name: shake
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
    - url: https://raw.githubusercontent.com/RustCrypto/XOFs/8f3e56dc4e197b8adbc3d5a9ed109e326d6b159c/shake/README.md
      title: shake 0.1.0 README
      published: null
      accessed: 2026-12-28
      quote: |-
        Implementation of the SHAKE family of extendable-output functions (XOFs)
        defined in [NIST FIPS 202].
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/RustCrypto/XOFs/8f3e56dc4e197b8adbc3d5a9ed109e326d6b159c/shake/README.md
      title: shake 0.1.0 README
      published: null
      accessed: 2026-12-28
      quote: |-
        Implementation of the SHAKE family of extendable-output functions (XOFs)
        defined in [NIST FIPS 202].
summary: The digest operation involves neither key exchange nor digital signatures.
last_verified: 2026-12-29
confidence: primary
upstream_url: https://github.com/RustCrypto/XOFs
dependencies:
  - target: crates/digest
    constraint: ^0.11
    usage: runtime
    source: https://index.crates.io/sh/ak/shake
    basis: declared
    phase: runtime
  - target: crates/digest
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/sh/ak/shake
    basis: declared
    phase: build
  - target: crates/hex-literal
    constraint: ^1
    usage: possible
    source: https://index.crates.io/sh/ak/shake
    basis: declared
    phase: build
  - target: crates/keccak
    constraint: ^0.2
    usage: runtime
    source: https://index.crates.io/sh/ak/shake
    basis: declared
    phase: runtime
  - target: crates/sponge-cursor
    constraint: ^0.1
    usage: runtime
    source: https://index.crates.io/sh/ak/shake
    basis: declared
    phase: runtime
---

The digest operation involves neither key exchange nor digital signatures.

This entry covers the standalone SHAKE crate. A protocol that uses its output needs a separate assessment.
