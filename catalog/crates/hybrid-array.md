---
schema_version: 3
description: The hybrid-array crate combines Rust const generics with type-level size constraints for arrays.
description_source: https://raw.githubusercontent.com/RustCrypto/hybrid-array/88165faad1f7e0cc8c27f35498820b04b4522655/README.md
latest_known_version: 0.4.16
latest_known_version_source: https://index.crates.io/hy/br/hybrid-array
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate provides array operations in memory without network requests or public-key operations.
aliases: []
registry: crates/hybrid-array
id: hybrid-array
name: hybrid-array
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
    - url: https://raw.githubusercontent.com/RustCrypto/hybrid-array/88165faad1f7e0cc8c27f35498820b04b4522655/README.md
      title: hybrid-array 0.4.16 README
      published: null
      accessed: 2026-12-28
      quote: |-
        Hybrid array type combining const generics with the expressiveness of
        [`typenum`]-based constraints, providing an alternative to [`generic-array`]
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/RustCrypto/hybrid-array/88165faad1f7e0cc8c27f35498820b04b4522655/README.md
      title: hybrid-array 0.4.16 README
      published: null
      accessed: 2026-12-28
      quote: |-
        Hybrid array type combining const generics with the expressiveness of
        [`typenum`]-based constraints, providing an alternative to [`generic-array`]
summary: The array type performs neither key exchange nor digital signing.
last_verified: 2026-12-29
confidence: primary
upstream_url: https://github.com/RustCrypto/hybrid-array
dependencies:
  - target: crates/arbitrary
    constraint: ^1
    usage: possible
    source: https://index.crates.io/hy/br/hybrid-array
    basis: declared
    phase: runtime
  - target: crates/bytemuck
    constraint: ^1
    usage: possible
    source: https://index.crates.io/hy/br/hybrid-array
    basis: declared
    phase: runtime
  - target: crates/ctutils
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/hy/br/hybrid-array
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1
    usage: possible
    source: https://index.crates.io/hy/br/hybrid-array
    basis: declared
    phase: runtime
  - target: crates/serde_json
    constraint: ^1
    usage: possible
    source: https://index.crates.io/hy/br/hybrid-array
    basis: declared
    phase: build
  - target: crates/subtle
    constraint: ^2
    usage: possible
    source: https://index.crates.io/hy/br/hybrid-array
    basis: declared
    phase: runtime
  - target: crates/typenum
    constraint: ^1.20
    usage: runtime
    source: https://index.crates.io/hy/br/hybrid-array
    basis: declared
    phase: runtime
  - target: crates/zerocopy
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/hy/br/hybrid-array
    basis: declared
    phase: runtime
  - target: crates/zeroize
    constraint: ^1.8
    usage: possible
    source: https://index.crates.io/hy/br/hybrid-array
    basis: declared
    phase: runtime
---

The array type performs neither key exchange nor digital signing.

Its callers determine what the array contains and how they use the data.
