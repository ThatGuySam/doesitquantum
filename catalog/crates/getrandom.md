---
schema_version: 3
description: A small cross-platform library for retrieving random data from system source.
description_source: https://crates.io/api/v1/crates/getrandom
latest_known_version: 0.4.3
latest_known_version_source: https://crates.io/api/v1/crates/getrandom
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: crates/getrandom
dependencies:
  - target: crates/cfg-if
    constraint: ^1
    usage: runtime
    source: https://crates.io/api/v1/crates/getrandom/0.4.3/dependencies
  - target: crates/js-sys
    constraint: ^0.3.77
    usage: possible
    source: https://crates.io/api/v1/crates/getrandom/0.4.3/dependencies
  - target: crates/libc
    constraint: ^0.2.154
    usage: possible
    source: https://crates.io/api/v1/crates/getrandom/0.4.3/dependencies
  - target: crates/r-efi
    constraint: ^6
    usage: possible
    source: https://crates.io/api/v1/crates/getrandom/0.4.3/dependencies
  - target: crates/rand_core
    constraint: ^0.10.0
    usage: possible
    source: https://crates.io/api/v1/crates/getrandom/0.4.3/dependencies
  - target: crates/wasm-bindgen
    constraint: ^0.2.98
    usage: possible
    source: https://crates.io/api/v1/crates/getrandom/0.4.3/dependencies
id: "getrandom"
name: "getrandom"
kind: "package"
ecosystem: "crates"
vendor: "rust-random"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for getrandom"
      published: null
      accessed: "2026-12-03"
      quote: "A small cross-platform library for retrieving random data from system source"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for getrandom"
      published: null
      accessed: "2026-12-03"
      quote: "A small cross-platform library for retrieving random data from system source"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
