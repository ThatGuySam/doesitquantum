---
schema_version: 3
description: Common utilities and extension traits for the futures-rs library.
description_source: https://crates.io/api/v1/crates/futures-util
latest_known_version: 0.3.34
latest_known_version_source: https://crates.io/api/v1/crates/futures-util
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate provides adapters and combinators for futures and streams supplied by the caller.
aliases: []
registry: crates/futures-util
dependencies:
  - target: crates/futures
    constraint: ^0.1.25
    usage: possible
    source: https://index.crates.io/fu/tu/futures-util
    basis: declared
    phase: runtime
  - target: crates/futures-channel
    constraint: ^0.3.34
    usage: possible
    source: https://index.crates.io/fu/tu/futures-util
    basis: declared
    phase: runtime
  - target: crates/futures-core
    constraint: ^0.3.34
    usage: runtime
    source: https://index.crates.io/fu/tu/futures-util
    basis: declared
    phase: runtime
  - target: crates/futures-io
    constraint: ^0.3.34
    usage: possible
    source: https://index.crates.io/fu/tu/futures-util
    basis: declared
    phase: runtime
  - target: crates/futures-macro
    constraint: =0.3.34
    usage: possible
    source: https://index.crates.io/fu/tu/futures-util
    basis: declared
    phase: runtime
  - target: crates/futures-sink
    constraint: ^0.3.34
    usage: possible
    source: https://index.crates.io/fu/tu/futures-util
    basis: declared
    phase: runtime
  - target: crates/futures-task
    constraint: ^0.3.34
    usage: runtime
    source: https://index.crates.io/fu/tu/futures-util
    basis: declared
    phase: runtime
  - target: crates/libc
    constraint: ^0.2.26
    usage: possible
    source: https://index.crates.io/fu/tu/futures-util
    basis: declared
    phase: runtime
  - target: crates/memchr
    constraint: ^2.2
    usage: possible
    source: https://index.crates.io/fu/tu/futures-util
    basis: declared
    phase: runtime
  - target: crates/pin-project-lite
    constraint: ^0.2.6
    usage: runtime
    source: https://index.crates.io/fu/tu/futures-util
    basis: declared
    phase: runtime
  - target: crates/portable-atomic
    constraint: ^1.13.1
    usage: possible
    source: https://index.crates.io/fu/tu/futures-util
    basis: declared
    phase: runtime
  - target: crates/portable-atomic-util
    constraint: ^0.2.7
    usage: possible
    source: https://index.crates.io/fu/tu/futures-util
    basis: declared
    phase: runtime
  - target: crates/slab
    constraint: ^0.4.7
    usage: possible
    source: https://index.crates.io/fu/tu/futures-util
    basis: declared
    phase: runtime
  - target: crates/spin
    constraint: ^0.12.0
    usage: possible
    source: https://index.crates.io/fu/tu/futures-util
    basis: declared
    phase: runtime
  - target: crates/tokio
    constraint: ^0.1.11
    usage: possible
    source: https://index.crates.io/fu/tu/futures-util
    basis: declared
    phase: build
    relationship: context
    scope: The compatibility examples run adapted futures on a Tokio executor using local channels.
  - target: crates/tokio-io
    constraint: ^0.1.9
    usage: possible
    source: https://index.crates.io/fu/tu/futures-util
    basis: declared
    phase: runtime
id: "futures-util"
name: "futures-util"
kind: "package"
ecosystem: "crates"
vendor: "rust-lang"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for futures-util
      published: null
      accessed: 2026-12-03
      quote: Common utilities and extension traits for the futures-rs library.
    - url: https://docs.rs/crate/futures-util/0.3.34
      title: futures-util 0.3.34 publisher documentation
      published: null
      accessed: 2026-12-10
      quote: Common utilities and extension traits for the futures-rs library.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for futures-util
      published: null
      accessed: 2026-12-03
      quote: Common utilities and extension traits for the futures-rs library.
    - url: https://docs.rs/crate/futures-util/0.3.34
      title: futures-util 0.3.34 publisher documentation
      published: null
      accessed: 2026-12-10
      quote: Common utilities and extension traits for the futures-rs library.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
