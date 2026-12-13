---
schema_version: 3
description: Support code shared by PHF libraries.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.14.0
latest_known_version_source: https://index.crates.io/ph/f_/phf_shared
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Shared support code for perfect-hash-function maps; pure computation.
aliases: []
registry: crates/phf_shared
id: phf_shared
name: phf_shared
kind: package
ecosystem: crates
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Shared support code for perfect-hash-function maps; pure computation.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/rust-phf/rust-phf
dependencies:
  - target: crates/siphasher
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/ph/f_/phf_shared
    basis: declared
    phase: runtime
  - target: crates/uncased
    constraint: ^0.9.9
    usage: possible
    source: https://index.crates.io/ph/f_/phf_shared
    basis: declared
    phase: runtime
  - target: crates/unicase
    constraint: ^2.8.1
    usage: possible
    source: https://index.crates.io/ph/f_/phf_shared
    basis: declared
    phase: runtime
---

Shared support code for perfect-hash-function maps; pure computation.
