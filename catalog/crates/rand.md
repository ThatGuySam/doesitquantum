---
schema_version: 3
description: Random number generators and other randomness functionality.
description_source: https://crates.io/api/v1/crates/rand
latest_known_version: 0.10.5
latest_known_version_source: https://index.crates.io/ra/nd/rand
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate provides local random number generation and sampling.
aliases: []
registry: crates/rand
dependencies:
  - target: crates/chacha20
    constraint: ^0.10.0
    usage: possible
    source: https://index.crates.io/ra/nd/rand
    basis: declared
    phase: runtime
  - target: crates/getrandom
    constraint: ^0.4.0
    usage: possible
    source: https://index.crates.io/ra/nd/rand
    basis: declared
    phase: runtime
  - target: crates/postcard
    constraint: ^1.1.3
    usage: possible
    source: https://index.crates.io/ra/nd/rand
    basis: declared
    phase: build
  - target: crates/rand_core
    constraint: ^0.10.0
    usage: runtime
    source: https://index.crates.io/ra/nd/rand
    basis: declared
    phase: runtime
  - target: crates/rand_pcg
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/ra/nd/rand
    basis: declared
    phase: build
  - target: crates/rayon
    constraint: ^1.7
    usage: possible
    source: https://index.crates.io/ra/nd/rand
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1.0.103
    usage: possible
    source: https://index.crates.io/ra/nd/rand
    basis: declared
    phase: runtime
  - target: crates/serde_json
    constraint: ^1.0.140
    usage: possible
    source: https://index.crates.io/ra/nd/rand
    basis: declared
    phase: build
id: "rand"
name: "rand"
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
      title: crates.io publisher metadata for rand
      published: null
      accessed: 2026-12-03
      quote: Random number generators and other randomness functionality.
    - url: https://docs.rs/crate/rand/0.10.5
      title: rand 0.10.5 · publisher documentation
      published: null
      accessed: 2026-12-10
      quote: Random number generators and other randomness functionality
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for rand
      published: null
      accessed: 2026-12-03
      quote: Random number generators and other randomness functionality.
    - url: https://docs.rs/crate/rand/0.10.5
      title: rand 0.10.5 · publisher documentation
      published: null
      accessed: 2026-12-10
      quote: Random number generators and other randomness functionality
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
