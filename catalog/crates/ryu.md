---
schema_version: 3
description: Fast floating point to string conversion.
description_source: https://crates.io/api/v1/crates/ryu
latest_known_version: 1.0.23
latest_known_version_source: https://crates.io/api/v1/crates/ryu
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate formats floating-point numbers as text.
aliases: []
registry: crates/ryu
dependencies:
  - target: crates/criterion
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/3/r/ryu
    basis: declared
    phase: build
  - target: crates/no-panic
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/3/r/ryu
    basis: declared
    phase: runtime
  - target: crates/num_cpus
    constraint: ^1.8
    usage: possible
    source: https://index.crates.io/3/r/ryu
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/3/r/ryu
    basis: declared
    phase: build
  - target: crates/rand_core
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/3/r/ryu
    basis: declared
    phase: build
  - target: crates/rand_xorshift
    constraint: ^0.5
    usage: possible
    source: https://index.crates.io/3/r/ryu
    basis: declared
    phase: build
id: "ryu"
name: "ryu"
kind: "package"
ecosystem: "crates"
vendor: "dtolnay"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for ryu
      published: null
      accessed: 2026-12-03
      quote: Fast floating point to string conversion
    - url: https://docs.rs/crate/ryu/1.0.23
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Fast floating point to string conversion
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for ryu
      published: null
      accessed: 2026-12-03
      quote: Fast floating point to string conversion
    - url: https://docs.rs/crate/ryu/1.0.23
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Fast floating point to string conversion
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
