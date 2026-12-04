---
schema_version: 3
description: This Rust library provides arbitrary-precision integer arithmetic for cryptographic software.
description_source: https://crates.io/api/v1/crates/crypto-bigint
latest_known_version: 0.7.11
latest_known_version_source: https://crates.io/api/v1/crates/crypto-bigint
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: crates/crypto-bigint
dependencies:
  - target: crates/cpubits
    constraint: ^0.1
    usage: runtime
    source: https://crates.io/api/v1/crates/crypto-bigint/0.7.11/dependencies
  - target: crates/ctutils
    constraint: ^0.4.8
    usage: runtime
    source: https://crates.io/api/v1/crates/crypto-bigint/0.7.11/dependencies
  - target: crates/der
    constraint: ^0.8
    usage: possible
    source: https://crates.io/api/v1/crates/crypto-bigint/0.7.11/dependencies
  - target: crates/getrandom
    constraint: ^0.4
    usage: possible
    source: https://crates.io/api/v1/crates/crypto-bigint/0.7.11/dependencies
  - target: crates/hybrid-array
    constraint: ^0.4.12
    usage: possible
    source: https://crates.io/api/v1/crates/crypto-bigint/0.7.11/dependencies
  - target: crates/num-traits
    constraint: ^0.2.19
    usage: runtime
    source: https://crates.io/api/v1/crates/crypto-bigint/0.7.11/dependencies
  - target: crates/rand_core
    constraint: ^0.10
    usage: possible
    source: https://crates.io/api/v1/crates/crypto-bigint/0.7.11/dependencies
  - target: crates/rlp
    constraint: ^0.6
    usage: possible
    source: https://crates.io/api/v1/crates/crypto-bigint/0.7.11/dependencies
  - target: crates/serdect
    constraint: ^0.4
    usage: possible
    source: https://crates.io/api/v1/crates/crypto-bigint/0.7.11/dependencies
  - target: crates/subtle
    constraint: ^2.6
    usage: possible
    source: https://crates.io/api/v1/crates/crypto-bigint/0.7.11/dependencies
  - target: crates/zeroize
    constraint: ^1
    usage: possible
    source: https://crates.io/api/v1/crates/crypto-bigint/0.7.11/dependencies
id: "crypto-bigint"
name: "crypto-bigint"
kind: "package"
ecosystem: "crates"
vendor: "RustCrypto"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/crypto-bigint"
      title: "crates.io publisher metadata for crypto-bigint"
      published: null
      accessed: "2026-12-03"
      quote: "Pure Rust implementation of a big integer library which has been designed from the ground-up for use in cryptographic applications. Provides constant-time,"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/crypto-bigint"
      title: "crates.io publisher metadata for crypto-bigint"
      published: null
      accessed: "2026-12-03"
      quote: "Pure Rust implementation of a big integer library which has been designed from the ground-up for use in cryptographic applications. Provides constant-time,"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
