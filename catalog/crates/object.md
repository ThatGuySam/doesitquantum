---
schema_version: 3
description: The object crate reads and writes object files and executable file formats across platforms.
description_source: https://raw.githubusercontent.com/gimli-rs/object/7b4437848e7a6fb622a1437a756ad56eeffb17b9/README.md
latest_known_version: 0.41.1
latest_known_version_source: https://index.crates.io/ob/je/object
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-28
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The file format APIs read and write local data structures without public-key operations.
aliases: []
registry: crates/object
id: object
name: object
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
  sources:
    - url: https://raw.githubusercontent.com/gimli-rs/object/7b4437848e7a6fb622a1437a756ad56eeffb17b9/README.md
      title: object 0.41.1 README
      published: null
      accessed: 2026-12-28
      quote: |-
        The `object` crate provides a unified interface to working with object files
        across platforms.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/gimli-rs/object/7b4437848e7a6fb622a1437a756ad56eeffb17b9/README.md
      title: object 0.41.1 README
      published: null
      accessed: 2026-12-28
      quote: |-
        The `object` crate provides a unified interface to working with object files
        across platforms.
summary: Reading and writing object files does not involve key exchange or digital signing.
last_verified: 2026-12-28
confidence: primary
upstream_url: https://github.com/gimli-rs/object
dependencies:
  - target: crates/crc32fast
    constraint: ^1.2
    usage: possible
    source: https://index.crates.io/ob/je/object
    basis: declared
    phase: runtime
  - target: crates/flate2
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ob/je/object
    basis: declared
    phase: runtime
  - target: crates/hashbrown
    constraint: ^0.17.0
    usage: possible
    source: https://index.crates.io/ob/je/object
    basis: declared
    phase: runtime
  - target: crates/indexmap
    constraint: ^2.14
    usage: possible
    source: https://index.crates.io/ob/je/object
    basis: declared
    phase: runtime
  - target: crates/memchr
    constraint: ^2.4.1
    usage: possible
    source: https://index.crates.io/ob/je/object
    basis: declared
    phase: runtime
  - target: crates/rustc-std-workspace-alloc
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/ob/je/object
    basis: declared
    phase: runtime
  - target: crates/rustc-std-workspace-core
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/ob/je/object
    basis: declared
    phase: runtime
  - target: crates/ruzstd
    constraint: ^0.9.0
    usage: possible
    source: https://index.crates.io/ob/je/object
    basis: declared
    phase: runtime
  - target: crates/wasmparser
    constraint: ^0.264.0
    usage: possible
    source: https://index.crates.io/ob/je/object
    basis: declared
    phase: runtime
---

Reading and writing object files does not involve key exchange or digital signing.

This assessment covers the file format library. Separate tools can sign the files it produces.
