---
schema_version: 3
description: The kem crate defines Rust traits for key encapsulation mechanisms.
description_source: https://crates.io/api/v1/crates/kem/0.3.0
latest_known_version: 0.3.0
latest_known_version_source: https://index.crates.io/3/k/kem
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: types-or-data-only
  reason: The crate defines interfaces that other libraries implement.
aliases: []
registry: crates/kem
id: kem
name: kem
kind: package
ecosystem: crates
vendor: RustCrypto
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  note: The crate defines interfaces that other libraries implement.
  since_version: null
  algorithm: null
  sources:
    - url: https://crates.io/api/v1/crates/kem/0.3.0
      title: kem 0.3.0 publisher description
      accessed: 2026-12-29
      published: 2026-04-03
      quote: Traits for Key Encapsulation Mechanisms (KEMs)
    - url: https://raw.githubusercontent.com/RustCrypto/traits/23118eab10a60fb31ee81785bd02dac7ccb12681/kem/README.md
      title: kem 0.3.0 README.md
      accessed: 2026-12-29
      published: 2026-04-03
      quote: |-
        This is intended to be implemented by libraries which produce or contain implementations of key
        encapsulation mechanisms, and used by libraries which want to produce or consume encapsulated
        secrets while generically supporting any compatible backend.
signatures:
  status: not-applicable
  note: The crate defines interfaces that other libraries implement.
  since_version: null
  algorithm: null
  sources:
    - url: https://crates.io/api/v1/crates/kem/0.3.0
      title: kem 0.3.0 publisher description
      accessed: 2026-12-29
      published: 2026-04-03
      quote: Traits for Key Encapsulation Mechanisms (KEMs)
    - url: https://raw.githubusercontent.com/RustCrypto/traits/23118eab10a60fb31ee81785bd02dac7ccb12681/kem/README.md
      title: kem 0.3.0 README.md
      accessed: 2026-12-29
      published: 2026-04-03
      quote: |-
        This is intended to be implemented by libraries which produce or contain implementations of key
        encapsulation mechanisms, and used by libraries which want to produce or consume encapsulated
        secrets while generically supporting any compatible backend.
summary: The traits let callers work with different key encapsulation libraries. The chosen implementation determines the available mechanisms.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: crates/crypto-common
    constraint: ^0.2
    usage: runtime
    source: https://index.crates.io/3/k/kem
    basis: declared
    phase: runtime
  - target: crates/rand_core
    constraint: ^0.10
    usage: runtime
    source: https://index.crates.io/3/k/kem
    basis: declared
    phase: runtime
---

The traits let callers work with different key encapsulation libraries. The chosen implementation determines the available mechanisms.
