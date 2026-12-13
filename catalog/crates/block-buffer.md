---
schema_version: 3
description: Buffer types for block processing of data.
description_source: https://crates.io/api/v1/crates/block-buffer
latest_known_version: 0.12.2
latest_known_version_source: https://index.crates.io/bl/oc/block-buffer
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate buffers caller-supplied blocks for use by other algorithms.
aliases: []
registry: crates/block-buffer
dependencies:
  - target: crates/hex-literal
    constraint: ^1
    usage: possible
    source: https://index.crates.io/bl/oc/block-buffer
    basis: declared
    phase: build
  - target: crates/hybrid-array
    constraint: ^0.4
    usage: runtime
    source: https://index.crates.io/bl/oc/block-buffer
    basis: declared
    phase: runtime
  - target: crates/zeroize
    constraint: ^1.8
    usage: possible
    source: https://index.crates.io/bl/oc/block-buffer
    basis: declared
    phase: runtime
id: "block-buffer"
name: "block-buffer"
kind: "package"
ecosystem: "crates"
vendor: "RustCrypto"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for block-buffer
      published: null
      accessed: 2026-12-03
      quote: Buffer types for block processing of data
    - url: https://docs.rs/crate/block-buffer/0.12.2
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Buffer types for block processing of data
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for block-buffer
      published: null
      accessed: 2026-12-03
      quote: Buffer types for block processing of data
    - url: https://docs.rs/crate/block-buffer/0.12.2
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Buffer types for block processing of data
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
