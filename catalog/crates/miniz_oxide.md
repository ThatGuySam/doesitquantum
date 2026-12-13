---
schema_version: 3
description: DEFLATE compression and decompression library rewritten in Rust based on miniz.
description_source: https://crates.io/api/v1/crates/miniz_oxide
latest_known_version: 0.9.1
latest_known_version_source: https://crates.io/api/v1/crates/miniz_oxide
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate compresses and decompresses caller-supplied data with DEFLATE.
aliases: []
registry: crates/miniz_oxide
dependencies:
  - target: crates/adler2
    constraint: ^2.0
    usage: runtime
    source: https://index.crates.io/mi/ni/miniz_oxide
    basis: declared
    phase: runtime
  - target: crates/rustc-std-workspace-alloc
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/mi/ni/miniz_oxide
    basis: declared
    phase: runtime
  - target: crates/rustc-std-workspace-core
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/mi/ni/miniz_oxide
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/mi/ni/miniz_oxide
    basis: declared
    phase: runtime
  - target: crates/simd-adler32
    constraint: ^0.3.8
    usage: possible
    source: https://index.crates.io/mi/ni/miniz_oxide
    basis: declared
    phase: runtime
id: "miniz_oxide"
name: "miniz_oxide"
kind: "package"
ecosystem: "crates"
vendor: "Frommi"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for miniz_oxide
      published: null
      accessed: 2026-12-03
      quote: DEFLATE compression and decompression library rewritten in Rust based on miniz
    - url: https://docs.rs/crate/miniz_oxide/0.9.1
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: DEFLATE compression and decompression library rewritten in Rust based on miniz
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for miniz_oxide
      published: null
      accessed: 2026-12-03
      quote: DEFLATE compression and decompression library rewritten in Rust based on miniz
    - url: https://docs.rs/crate/miniz_oxide/0.9.1
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: DEFLATE compression and decompression library rewritten in Rust based on miniz
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
