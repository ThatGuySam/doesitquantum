---
schema_version: 3
description: Common traits used by cryptographic algorithms.
description_source: https://crates.io/api/v1/crates/crypto-common
latest_known_version: 0.2.2
latest_known_version_source: https://crates.io/api/v1/crates/crypto-common
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate defines shared traits and types for cryptographic implementations.
aliases: []
registry: crates/crypto-common
dependencies:
  - target: crates/getrandom
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/cr/yp/crypto-common
    basis: declared
    phase: runtime
  - target: crates/hybrid-array
    constraint: ^0.4.7
    usage: runtime
    source: https://index.crates.io/cr/yp/crypto-common
    basis: declared
    phase: runtime
  - target: crates/rand_core
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/cr/yp/crypto-common
    basis: declared
    phase: runtime
id: "crypto-common"
name: "crypto-common"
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
      title: crates.io publisher metadata for crypto-common
      published: null
      accessed: 2026-12-03
      quote: Common traits used by cryptographic algorithms
    - url: https://docs.rs/crate/crypto-common/0.2.2
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Common traits used by cryptographic algorithms
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for crypto-common
      published: null
      accessed: 2026-12-03
      quote: Common traits used by cryptographic algorithms
    - url: https://docs.rs/crate/crypto-common/0.2.2
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Common traits used by cryptographic algorithms
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
