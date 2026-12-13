---
schema_version: 3
description: ChaCha random number generator.
description_source: https://crates.io/api/v1/crates/rand_chacha
latest_known_version: 0.10.0
latest_known_version_source: https://crates.io/api/v1/crates/rand_chacha
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate supplies ChaCha pseudorandom number generators for use by callers.
aliases: []
registry: crates/rand_chacha
dependencies:
  - target: crates/getrandom
    constraint: ^0.4.0-rc.1
    usage: possible
    source: https://index.crates.io/ra/nd/rand_chacha
    basis: declared
    phase: build
  - target: crates/ppv-lite86
    constraint: ^0.2.14
    usage: runtime
    source: https://index.crates.io/ra/nd/rand_chacha
    basis: declared
    phase: runtime
  - target: crates/rand_core
    constraint: ^0.10.0
    usage: runtime
    source: https://index.crates.io/ra/nd/rand_chacha
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/ra/nd/rand_chacha
    basis: declared
    phase: runtime
  - target: crates/serde_json
    constraint: ^1.0.120
    usage: possible
    source: https://index.crates.io/ra/nd/rand_chacha
    basis: declared
    phase: build
id: "rand_chacha"
name: "rand_chacha"
kind: "package"
ecosystem: "crates"
vendor: "rust-random"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for rand_chacha
      published: null
      accessed: 2026-12-03
      quote: ChaCha random number generator
    - url: https://docs.rs/crate/rand_chacha/0.10.0
      title: rand_chacha 0.10.0 · publisher documentation
      published: null
      accessed: 2026-12-10
      quote: ChaCha random number generator
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for rand_chacha
      published: null
      accessed: 2026-12-03
      quote: ChaCha random number generator
    - url: https://docs.rs/crate/rand_chacha/0.10.0
      title: rand_chacha 0.10.0 · publisher documentation
      published: null
      accessed: 2026-12-10
      quote: ChaCha random number generator
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
