---
schema_version: 3
description: Wrappers to create fully-featured Mutex and RwLock types.
description_source: https://crates.io/api/v1/crates/lock_api
latest_known_version: 0.5.0
latest_known_version_source: https://crates.io/api/v1/crates/lock_api
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate defines lock interfaces and wrappers around caller-supplied synchronization primitives.
aliases: []
registry: crates/lock_api
dependencies:
  - target: crates/owning_ref
    constraint: ^0.4.1
    usage: possible
    source: https://index.crates.io/lo/ck/lock_api
    basis: declared
    phase: runtime
  - target: crates/scopeguard
    constraint: ^1.2.0
    usage: runtime
    source: https://index.crates.io/lo/ck/lock_api
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0.229
    usage: possible
    source: https://index.crates.io/lo/ck/lock_api
    basis: declared
    phase: runtime
  - target: crates/static_assertions
    constraint: ^1.1.0
    usage: possible
    source: https://index.crates.io/lo/ck/lock_api
    basis: declared
    phase: build
id: "lock_api"
name: "lock_api"
kind: "package"
ecosystem: "crates"
vendor: "Amanieu"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for lock_api
      published: null
      accessed: 2026-12-03
      quote: Wrappers to create fully-featured Mutex and RwLock types. Compatible with no_std.
    - url: https://docs.rs/crate/lock_api/0.5.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Wrappers to create fully-featured Mutex and RwLock types. Compatible with no_std.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for lock_api
      published: null
      accessed: 2026-12-03
      quote: Wrappers to create fully-featured Mutex and RwLock types. Compatible with no_std.
    - url: https://docs.rs/crate/lock_api/0.5.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Wrappers to create fully-featured Mutex and RwLock types. Compatible with no_std.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
