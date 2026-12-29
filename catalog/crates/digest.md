---
schema_version: 3
description: Traits for cryptographic hash functions and message authentication codes.
description_source: https://crates.io/api/v1/crates/digest
latest_known_version: 0.11.3
latest_known_version_source: https://crates.io/api/v1/crates/digest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate defines traits and wrappers for hash and message authentication algorithms implemented by other crates.
aliases: []
registry: crates/digest
dependencies:
  - target: crates/blobby
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/di/ge/digest
    basis: declared
    phase: runtime
  - target: crates/block-buffer
    constraint: ^0.12
    usage: possible
    source: https://index.crates.io/di/ge/digest
    basis: declared
    phase: runtime
  - target: crates/const-oid
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/di/ge/digest
    basis: declared
    phase: runtime
  - target: crates/crypto-common
    constraint: ^0.2
    usage: runtime
    source: https://index.crates.io/di/ge/digest
    basis: declared
    phase: runtime
  - target: crates/ctutils
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/di/ge/digest
    basis: declared
    phase: runtime
  - target: crates/sha2
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/di/ge/digest
    basis: declared
    phase: build
    relationship: context
    scope: Development dependency used in the Digest trait examples to illustrate local hashing.
  - target: crates/zeroize
    constraint: ^1.7
    usage: possible
    source: https://index.crates.io/di/ge/digest
    basis: declared
    phase: runtime
id: "digest"
name: "digest"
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
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for digest
      published: null
      accessed: 2026-12-03
      quote: Traits for cryptographic hash functions and message authentication codes
    - url: https://docs.rs/crate/digest/0.11.3
      title: digest 0.11.3 publisher documentation
      published: null
      accessed: 2026-12-10
      quote: Traits for cryptographic hash functions and message authentication codes
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for digest
      published: null
      accessed: 2026-12-03
      quote: Traits for cryptographic hash functions and message authentication codes
    - url: https://docs.rs/crate/digest/0.11.3
      title: digest 0.11.3 publisher documentation
      published: null
      accessed: 2026-12-10
      quote: Traits for cryptographic hash functions and message authentication codes
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
