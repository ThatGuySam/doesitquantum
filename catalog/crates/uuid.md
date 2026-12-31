---
schema_version: 3
description: A library to generate and parse UUIDs.
description_source: https://crates.io/api/v1/crates/uuid/1.30.0
latest_known_version: 1.30.1
latest_known_version_source: https://index.crates.io/uu/id/uuid
latest_known_version_checked: 2026-12-31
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
    phase: runtime
  - target: crates/borsh
    constraint: ^1
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: runtime
  - target: crates/borsh-derive
    constraint: ^1
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: runtime
  - target: crates/bytemuck
    constraint: ^1.22
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: runtime
  - target: crates/criterion
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: build
  - target: crates/getrandom
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: runtime
  - target: crates/gungraun
    constraint: ^0.20
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: build
  - target: crates/js-sys
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: runtime
  - target: crates/md-5
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: runtime
  - target: crates/rand
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: runtime
  - target: crates/rustversion
    constraint: ^1
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1.0.221
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: build
  - target: crates/serde_core
    constraint: ^1.0.221
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: runtime
  - target: crates/serde_derive
    constraint: ^1.0.221
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: build
  - target: crates/serde_json
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: build
  - target: crates/serde_test
    constraint: ^1.0.56
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: build
  - target: crates/sha1_smol
    constraint: ^1
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: runtime
  - target: crates/slog
    constraint: ^2
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: runtime
  - target: crates/trybuild
    constraint: ^1.0.52
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: build
  - target: crates/uuid-rng-internal
    constraint: ^1.30.1
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: runtime
  - target: crates/wasm-bindgen
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: both
  - target: crates/wasm-bindgen-test
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: build
  - target: crates/zerocopy
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/uu/id/uuid
    basis: declared
    phase: runtime
---

Generates and parses UUIDs; v3/v5 use MD5/SHA-1 hashing only, no public-key operations.
