---
schema_version: 3
description: This Rust crate searches for bytes or substrings in a byte sequence.
description_source: https://crates.io/api/v1/crates/memchr
latest_known_version: 2.8.3
latest_known_version_source: https://crates.io/api/v1/crates/memchr
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: crates/memchr
dependencies:
  - target: crates/log
    constraint: ^0.4.20
    usage: possible
    source: https://crates.io/api/v1/crates/memchr/2.8.3/dependencies
  - target: crates/rustc-std-workspace-core
    constraint: ^1.0.0
    usage: possible
    source: https://crates.io/api/v1/crates/memchr/2.8.3/dependencies
id: "memchr"
name: "memchr"
kind: "package"
ecosystem: "crates"
vendor: "BurntSushi"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for memchr"
      published: null
      accessed: "2026-12-03"
      quote: "Provides extremely fast (uses SIMD on x86_64, aarch64 and wasm32) routines for 1, 2 or 3 byte search and single substring search."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for memchr"
      published: null
      accessed: "2026-12-03"
      quote: "Provides extremely fast (uses SIMD on x86_64, aarch64 and wasm32) routines for 1, 2 or 3 byte search and single substring search."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
