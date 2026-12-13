---
schema_version: 3
description: This Rust crate searches for bytes or substrings in a byte sequence.
description_source: https://crates.io/api/v1/crates/memchr
latest_known_version: 2.8.4
latest_known_version_source: https://index.crates.io/me/mc/memchr
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate searches caller-supplied byte slices.
aliases: []
registry: crates/memchr
dependencies:
  - target: crates/log
    constraint: ^0.4.20
    usage: possible
    source: https://index.crates.io/me/mc/memchr
    basis: declared
    phase: runtime
  - target: crates/quickcheck
    constraint: ^1.0.3
    usage: possible
    source: https://index.crates.io/me/mc/memchr
    basis: declared
    phase: build
  - target: crates/rustc-std-workspace-core
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/me/mc/memchr
    basis: declared
    phase: runtime
id: "memchr"
name: "memchr"
kind: "package"
ecosystem: "crates"
vendor: "BurntSushi"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for memchr
      published: null
      accessed: 2026-12-03
      quote: Provides extremely fast (uses SIMD on x86_64, aarch64 and wasm32) routines for 1, 2 or 3 byte search and single substring search.
    - url: https://docs.rs/crate/memchr/2.8.4
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: |-
        Provides extremely fast (uses SIMD on x86_64, aarch64 and wasm32) routines for
        1, 2 or 3 byte search and single substring search.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for memchr
      published: null
      accessed: 2026-12-03
      quote: Provides extremely fast (uses SIMD on x86_64, aarch64 and wasm32) routines for 1, 2 or 3 byte search and single substring search.
    - url: https://docs.rs/crate/memchr/2.8.4
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: |-
        Provides extremely fast (uses SIMD on x86_64, aarch64 and wasm32) routines for
        1, 2 or 3 byte search and single substring search.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
