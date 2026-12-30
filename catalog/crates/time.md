---
schema_version: 3
description: Date and time library.
description_source: https://crates.io/api/v1/crates/time
latest_known_version: 0.3.55
latest_known_version_source: https://crates.io/api/v1/crates/time
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate represents and formats dates, times, and durations.
aliases: []
registry: crates/time
dependencies:
  - target: crates/criterion
    constraint: ^0.8.1
    usage: possible
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: build
  - target: crates/deranged
    constraint: ^0.5.8
    usage: runtime
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: runtime
  - target: crates/js-sys
    constraint: ^0.3.58
    usage: possible
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: runtime
  - target: crates/libc
    constraint: ^0.2.98
    usage: possible
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: runtime
  - target: crates/num-conv
    constraint: ^0.2.2
    usage: runtime
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: runtime
  - target: crates/num-conv
    constraint: ^0.2.2
    usage: possible
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: build
  - target: crates/num_threads
    constraint: ^0.1.2
    usage: possible
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: runtime
  - target: crates/powerfmt
    constraint: ^0.2.0
    usage: runtime
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: runtime
  - target: crates/quickcheck
    constraint: ^1.0.3
    usage: possible
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: runtime
  - target: crates/quickcheck_macros
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.10.1
    usage: possible
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: runtime
  - target: crates/rand
    constraint: ^0.8.6
    usage: possible
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: both
  - target: crates/rand
    constraint: ^0.9.4
    usage: possible
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: both
  - target: crates/rstest
    constraint: ^0.26.1
    usage: possible
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: build
  - target: crates/rstest_reuse
    constraint: ^0.7.0
    usage: possible
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1.0.184
    usage: possible
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: build
  - target: crates/serde_core
    constraint: ^1.0.220
    usage: possible
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: runtime
  - target: crates/serde_json
    constraint: ^1.0.68
    usage: possible
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: build
  - target: crates/serde_test2
    constraint: ^2.0.0
    usage: possible
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: build
  - target: crates/time-core
    constraint: =0.1.9
    usage: runtime
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: runtime
  - target: crates/time-macros
    constraint: =0.2.32
    usage: possible
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: both
  - target: crates/trybuild
    constraint: ^1.0.102
    usage: possible
    source: https://index.crates.io/ti/me/time
    basis: declared
    phase: build
id: "time"
name: "time"
kind: "package"
ecosystem: "crates"
vendor: "time-rs"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates/time/0.3.55
      title: crates.io publisher metadata for time
      published: null
      accessed: 2026-12-29
      quote: "Date and time library. Fully interoperable with the standard library. Mostly compatible with #![no_std]."
    - url: https://docs.rs/crate/time/0.3.55
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: "Date and time library. Fully interoperable with the standard library. Mostly compatible with #![no_std]."
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates/time/0.3.55
      title: crates.io publisher metadata for time
      published: null
      accessed: 2026-12-29
      quote: "Date and time library. Fully interoperable with the standard library. Mostly compatible with #![no_std]."
    - url: https://docs.rs/crate/time/0.3.55
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: "Date and time library. Fully interoperable with the standard library. Mostly compatible with #![no_std]."
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
