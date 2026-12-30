---
schema_version: 3
description: A simple and fast random number generator.
description_source: https://crates.io/api/v1/crates/fastrand
latest_known_version: 2.5.0
latest_known_version_source: https://crates.io/api/v1/crates/fastrand
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate produces pseudorandom values for local callers.
aliases: []
registry: crates/fastrand
dependencies:
  - target: crates/getrandom
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/fa/st/fastrand
    basis: declared
    phase: build
  - target: crates/getrandom
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/fa/st/fastrand
    basis: declared
    phase: runtime
  - target: crates/rand
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/fa/st/fastrand
    basis: declared
    phase: build
  - target: crates/wasm-bindgen-test
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/fa/st/fastrand
    basis: declared
    phase: build
  - target: crates/wyhash
    constraint: ^0.6
    usage: possible
    source: https://index.crates.io/fa/st/fastrand
    basis: declared
    phase: build
id: "fastrand"
name: "fastrand"
kind: "package"
ecosystem: "crates"
vendor: "smol-rs"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates/fastrand/2.5.0
      title: crates.io publisher metadata for fastrand
      published: null
      accessed: 2026-12-29
      quote: A simple and fast random number generator
    - url: https://docs.rs/crate/fastrand/2.5.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A simple and fast random number generator
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates/fastrand/2.5.0
      title: crates.io publisher metadata for fastrand
      published: null
      accessed: 2026-12-29
      quote: A simple and fast random number generator
    - url: https://docs.rs/crate/fastrand/2.5.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A simple and fast random number generator
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
