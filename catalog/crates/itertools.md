---
schema_version: 3
description: Extra iterator adaptors, iterator methods, free functions, and macros.
description_source: https://crates.io/api/v1/crates/itertools
latest_known_version: 0.15.0
latest_known_version_source: https://crates.io/api/v1/crates/itertools
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate extends Rust iterators and works on caller-supplied values.
aliases: []
registry: crates/itertools
dependencies:
  - target: crates/criterion
    constraint: ^0.4.0
    usage: possible
    source: https://index.crates.io/it/er/itertools
    basis: declared
    phase: build
  - target: crates/either
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/it/er/itertools
    basis: declared
    phase: runtime
  - target: crates/paste
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/it/er/itertools
    basis: declared
    phase: build
  - target: crates/permutohedron
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/it/er/itertools
    basis: declared
    phase: build
  - target: crates/quickcheck
    constraint: ^0.9
    usage: possible
    source: https://index.crates.io/it/er/itertools
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/it/er/itertools
    basis: declared
    phase: build
id: "itertools"
name: "itertools"
kind: "package"
ecosystem: "crates"
vendor: "rust-itertools"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for itertools
      published: null
      accessed: 2026-12-03
      quote: Extra iterator adaptors, iterator methods, free functions, and macros.
    - url: https://docs.rs/crate/itertools/0.15.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Extra iterator adaptors, iterator methods, free functions, and macros.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for itertools
      published: null
      accessed: 2026-12-03
      quote: Extra iterator adaptors, iterator methods, free functions, and macros.
    - url: https://docs.rs/crate/itertools/0.15.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Extra iterator adaptors, iterator methods, free functions, and macros.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
