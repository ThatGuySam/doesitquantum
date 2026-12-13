---
schema_version: 3
description: Utilities for concurrent programming.
description_source: https://crates.io/api/v1/crates/crossbeam-utils
latest_known_version: 0.8.23
latest_known_version_source: https://crates.io/api/v1/crates/crossbeam-utils
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate supplies concurrency primitives for threads and shared memory.
aliases: []
registry: crates/crossbeam-utils
dependencies:
  - target: crates/loom
    constraint: ^0.7.1
    usage: possible
    source: https://index.crates.io/cr/os/crossbeam-utils
    basis: declared
    phase: runtime
  - target: crates/rand
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/cr/os/crossbeam-utils
    basis: declared
    phase: build
  - target: crates/rustversion
    constraint: ^1
    usage: possible
    source: https://index.crates.io/cr/os/crossbeam-utils
    basis: declared
    phase: build
id: "crossbeam-utils"
name: "crossbeam-utils"
kind: "package"
ecosystem: "crates"
vendor: "crossbeam-rs"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for crossbeam-utils
      published: null
      accessed: 2026-12-03
      quote: Utilities for concurrent programming
    - url: https://docs.rs/crate/crossbeam-utils/0.8.23
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Utilities for concurrent programming
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for crossbeam-utils
      published: null
      accessed: 2026-12-03
      quote: Utilities for concurrent programming
    - url: https://docs.rs/crate/crossbeam-utils/0.8.23
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Utilities for concurrent programming
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
