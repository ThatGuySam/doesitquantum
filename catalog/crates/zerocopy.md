---
schema_version: 3
description: Zerocopy makes zero-cost memory manipulation effortless.
description_source: https://crates.io/api/v1/crates/zerocopy
latest_known_version: 0.8.66
latest_known_version_source: https://crates.io/api/v1/crates/zerocopy
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate converts between structured values and their byte representations.
aliases: []
registry: crates/zerocopy
dependencies:
  - target: crates/elain
    constraint: ^0.3.0
    usage: possible
    source: https://index.crates.io/ze/ro/zerocopy
    basis: declared
    phase: build
  - target: crates/itertools
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/ze/ro/zerocopy
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.8.7
    usage: possible
    source: https://index.crates.io/ze/ro/zerocopy
    basis: declared
    phase: build
  - target: crates/regex
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/ze/ro/zerocopy
    basis: declared
    phase: build
  - target: crates/rustversion
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/ze/ro/zerocopy
    basis: declared
    phase: build
  - target: crates/static_assertions
    constraint: ^1.1
    usage: possible
    source: https://index.crates.io/ze/ro/zerocopy
    basis: declared
    phase: build
  - target: crates/zerocopy-derive
    constraint: =0.8.66
    usage: possible
    source: https://index.crates.io/ze/ro/zerocopy
    basis: declared
    phase: build
  - target: crates/zerocopy-derive
    constraint: =0.8.66
    usage: possible
    source: https://index.crates.io/ze/ro/zerocopy
    basis: declared
    phase: runtime
id: "zerocopy"
name: "zerocopy"
kind: "package"
ecosystem: "crates"
vendor: "google"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates/zerocopy/0.8.66
      title: crates.io publisher metadata for zerocopy
      published: null
      accessed: 2026-12-29
      quote: Zerocopy makes zero-cost memory manipulation effortless. We write "unsafe" so you don't have to.
    - url: https://docs.rs/crate/zerocopy/0.8.66
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Zerocopy makes zero-cost memory manipulation effortless. We write "unsafe" so you don't have to.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates/zerocopy/0.8.66
      title: crates.io publisher metadata for zerocopy
      published: null
      accessed: 2026-12-29
      quote: Zerocopy makes zero-cost memory manipulation effortless. We write "unsafe" so you don't have to.
    - url: https://docs.rs/crate/zerocopy/0.8.66
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Zerocopy makes zero-cost memory manipulation effortless. We write "unsafe" so you don't have to.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
