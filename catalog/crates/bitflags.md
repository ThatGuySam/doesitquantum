---
schema_version: 3
description: A macro to generate structures which behave like bitflags.
description_source: https://crates.io/api/v1/crates/bitflags
latest_known_version: 2.13.2
latest_known_version_source: https://crates.io/api/v1/crates/bitflags
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate expands macros that define bit flag types.
aliases: []
registry: crates/bitflags
dependencies:
  - target: crates/arbitrary
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/bi/tf/bitflags
    basis: declared
    phase: both
  - target: crates/bytemuck
    constraint: ^1.12
    usage: possible
    source: https://index.crates.io/bi/tf/bitflags
    basis: declared
    phase: runtime
  - target: crates/bytemuck
    constraint: ^1.12.2
    usage: possible
    source: https://index.crates.io/bi/tf/bitflags
    basis: declared
    phase: build
  - target: crates/rustversion
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/bi/tf/bitflags
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1.0.103
    usage: possible
    source: https://index.crates.io/bi/tf/bitflags
    basis: declared
    phase: build
  - target: crates/serde_core
    constraint: ^1.0.228
    usage: possible
    source: https://index.crates.io/bi/tf/bitflags
    basis: declared
    phase: runtime
  - target: crates/serde_json
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/bi/tf/bitflags
    basis: declared
    phase: build
  - target: crates/serde_test
    constraint: ^1.0.19
    usage: possible
    source: https://index.crates.io/bi/tf/bitflags
    basis: declared
    phase: build
  - target: crates/trybuild
    constraint: ^1.0.18
    usage: possible
    source: https://index.crates.io/bi/tf/bitflags
    basis: declared
    phase: build
  - target: crates/zerocopy
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/bi/tf/bitflags
    basis: declared
    phase: build
id: "bitflags"
name: "bitflags"
kind: "package"
ecosystem: "crates"
vendor: "bitflags"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for bitflags
      published: null
      accessed: 2026-12-03
      quote: A macro to generate structures which behave like bitflags.
    - url: https://docs.rs/crate/bitflags/2.13.2
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A macro to generate structures which behave like bitflags.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for bitflags
      published: null
      accessed: 2026-12-03
      quote: A macro to generate structures which behave like bitflags.
    - url: https://docs.rs/crate/bitflags/2.13.2
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A macro to generate structures which behave like bitflags.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
