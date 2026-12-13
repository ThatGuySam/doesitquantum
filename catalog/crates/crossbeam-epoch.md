---
schema_version: 3
description: Epoch-based garbage collection.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.9.21
latest_known_version_source: https://index.crates.io/cr/os/crossbeam-epoch
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Epoch-based memory reclamation for concurrent data structures; in-process only.
aliases: []
registry: crates/crossbeam-epoch
id: crossbeam-epoch
name: crossbeam-epoch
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
summary: Epoch-based memory reclamation for concurrent data structures; in-process only.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/crossbeam-rs/crossbeam
dependencies:
  - target: crates/crossbeam-utils
    constraint: ^0.8.18
    usage: runtime
    source: https://index.crates.io/cr/os/crossbeam-epoch
    basis: declared
    phase: runtime
  - target: crates/loom
    constraint: ^0.7.1
    usage: possible
    source: https://index.crates.io/cr/os/crossbeam-epoch
    basis: declared
    phase: runtime
  - target: crates/rand
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/cr/os/crossbeam-epoch
    basis: declared
    phase: build
---

Epoch-based memory reclamation for concurrent data structures; in-process only.
