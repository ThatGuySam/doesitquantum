---
schema_version: 3
description: A small cross-platform library for retrieving random data from system source.
description_source: https://crates.io/api/v1/crates/getrandom
latest_known_version: 0.4.4
latest_known_version_source: https://index.crates.io/ge/tr/getrandom
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate obtains random bytes from a system source for use by callers.
aliases: []
registry: crates/getrandom
dependencies:
  - target: crates/cfg-if
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/ge/tr/getrandom
    basis: declared
    phase: runtime
  - target: crates/js-sys
    constraint: ^0.3.77
    usage: possible
    source: https://index.crates.io/ge/tr/getrandom
    basis: declared
    phase: runtime
  - target: crates/libc
    constraint: ^0.2.176
    usage: possible
    source: https://index.crates.io/ge/tr/getrandom
    basis: declared
    phase: runtime
  - target: crates/libc
    constraint: ^0.2.190
    usage: possible
    source: https://index.crates.io/ge/tr/getrandom
    basis: declared
    phase: runtime
  - target: crates/r-efi
    constraint: ^7
    usage: possible
    source: https://index.crates.io/ge/tr/getrandom
    basis: declared
    phase: runtime
  - target: crates/rand_core
    constraint: ^0.10.0
    usage: possible
    source: https://index.crates.io/ge/tr/getrandom
    basis: declared
    phase: runtime
  - target: crates/wasm-bindgen
    constraint: ^0.2.98
    usage: possible
    source: https://index.crates.io/ge/tr/getrandom
    basis: declared
    phase: runtime
id: "getrandom"
name: "getrandom"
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
      title: crates.io publisher metadata for getrandom
      published: null
      accessed: 2026-12-03
      quote: A small cross-platform library for retrieving random data from system source
    - url: https://docs.rs/crate/getrandom/0.4.4
      title: getrandom 0.4.4 · publisher documentation
      published: null
      accessed: 2026-12-10
      quote: retrieving random data from system source
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for getrandom
      published: null
      accessed: 2026-12-03
      quote: A small cross-platform library for retrieving random data from system source
    - url: https://docs.rs/crate/getrandom/0.4.4
      title: getrandom 0.4.4 · publisher documentation
      published: null
      accessed: 2026-12-10
      quote: retrieving random data from system source
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
