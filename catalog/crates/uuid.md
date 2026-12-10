---
schema_version: 3
description: A library to generate and parse UUIDs.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 1.29.3
latest_known_version_source: https://index.crates.io/uu/id/uuid
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Generates and parses UUIDs; v3/v5 use MD5/SHA-1 hashing only, no public-key operations.
aliases: []
registry: crates/uuid
id: uuid
name: uuid (Rust)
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
summary: Generates and parses UUIDs; v3/v5 use MD5/SHA-1 hashing only, no public-key operations.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/uuid-rs/uuid
dependencies:
  - target: crates/arbitrary
    constraint: ^1.1.3
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
  - target: crates/borsh
    constraint: ^1
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
  - target: crates/borsh-derive
    constraint: ^1
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
  - target: crates/bytemuck
    constraint: ^1.22
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
  - target: crates/getrandom
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
  - target: crates/js-sys
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
  - target: crates/md-5
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
  - target: crates/rand
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
  - target: crates/serde_core
    constraint: ^1.0.221
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
  - target: crates/sha1_smol
    constraint: ^1
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
  - target: crates/slog
    constraint: ^2
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
  - target: crates/uuid-rng-internal
    constraint: ^1.29.3
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
  - target: crates/wasm-bindgen
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
  - target: crates/zerocopy
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
---

Generates and parses UUIDs; v3/v5 use MD5/SHA-1 hashing only, no public-key operations.
