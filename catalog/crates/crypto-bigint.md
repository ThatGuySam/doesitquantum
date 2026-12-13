---
schema_version: 3
description: This Rust library provides arbitrary-precision integer arithmetic for cryptographic software.
description_source: https://crates.io/api/v1/crates/crypto-bigint
latest_known_version: 0.7.12
latest_known_version_source: https://index.crates.io/cr/yp/crypto-bigint
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate implements integer and modular arithmetic for use by other cryptographic implementations.
aliases: []
registry: crates/crypto-bigint
dependencies:
  - target: crates/chacha20
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/cr/yp/crypto-bigint
    basis: declared
    phase: build
  - target: crates/cpubits
    constraint: ^0.1
    usage: runtime
    source: https://index.crates.io/cr/yp/crypto-bigint
    basis: declared
    phase: runtime
  - target: crates/criterion
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/cr/yp/crypto-bigint
    basis: declared
    phase: build
  - target: crates/ctutils
    constraint: ^0.4.8
    usage: runtime
    source: https://index.crates.io/cr/yp/crypto-bigint
    basis: declared
    phase: runtime
  - target: crates/der
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/cr/yp/crypto-bigint
    basis: declared
    phase: runtime
  - target: crates/getrandom
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/cr/yp/crypto-bigint
    basis: declared
    phase: runtime
  - target: crates/hex-literal
    constraint: ^1
    usage: possible
    source: https://index.crates.io/cr/yp/crypto-bigint
    basis: declared
    phase: build
  - target: crates/hybrid-array
    constraint: ^0.4.12
    usage: possible
    source: https://index.crates.io/cr/yp/crypto-bigint
    basis: declared
    phase: runtime
  - target: crates/num-bigint
    constraint: ^0.5
    usage: possible
    source: https://index.crates.io/cr/yp/crypto-bigint
    basis: declared
    phase: build
  - target: crates/num-integer
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/cr/yp/crypto-bigint
    basis: declared
    phase: build
  - target: crates/num-modular
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/cr/yp/crypto-bigint
    basis: declared
    phase: build
  - target: crates/num-traits
    constraint: ^0.2.19
    usage: runtime
    source: https://index.crates.io/cr/yp/crypto-bigint
    basis: declared
    phase: runtime
  - target: crates/proptest
    constraint: ^1.11
    usage: possible
    source: https://index.crates.io/cr/yp/crypto-bigint
    basis: declared
    phase: build
  - target: crates/rand_core
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/cr/yp/crypto-bigint
    basis: declared
    phase: both
  - target: crates/rlp
    constraint: ^0.6
    usage: possible
    source: https://index.crates.io/cr/yp/crypto-bigint
    basis: declared
    phase: runtime
  - target: crates/serdect
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/cr/yp/crypto-bigint
    basis: declared
    phase: runtime
  - target: crates/subtle
    constraint: ^2.6
    usage: possible
    source: https://index.crates.io/cr/yp/crypto-bigint
    basis: declared
    phase: runtime
  - target: crates/zeroize
    constraint: ^1
    usage: possible
    source: https://index.crates.io/cr/yp/crypto-bigint
    basis: declared
    phase: runtime
id: "crypto-bigint"
name: "crypto-bigint"
kind: "package"
ecosystem: "crates"
vendor: "RustCrypto"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates/crypto-bigint
      title: crates.io publisher metadata for crypto-bigint
      published: null
      accessed: 2026-12-03
      quote: Pure Rust implementation of a big integer library which has been designed from the ground-up for use in cryptographic applications. Provides constant-time,
    - url: https://docs.rs/crate/crypto-bigint/0.7.12
      title: crypto-bigint 0.7.12 · publisher documentation
      published: null
      accessed: 2026-12-10
      quote: big integer library
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates/crypto-bigint
      title: crates.io publisher metadata for crypto-bigint
      published: null
      accessed: 2026-12-03
      quote: Pure Rust implementation of a big integer library which has been designed from the ground-up for use in cryptographic applications. Provides constant-time,
    - url: https://docs.rs/crate/crypto-bigint/0.7.12
      title: crypto-bigint 0.7.12 · publisher documentation
      published: null
      accessed: 2026-12-10
      quote: big integer library
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
