---
schema_version: 3
description: Lightweight runtime CPU feature detection for aarch64, loongarch64.
description_source: https://crates.io/api/v1/crates/cpufeatures
latest_known_version: 0.3.2
latest_known_version_source: https://index.crates.io/cp/uf/cpufeatures
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate queries CPU instruction-set features on the host.
aliases: []
registry: crates/cpufeatures
dependencies:
  - target: crates/libc
    constraint: ^0.2.155
    usage: possible
    source: https://index.crates.io/cp/uf/cpufeatures
    basis: declared
    phase: runtime
id: "cpufeatures"
name: "cpufeatures"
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
      title: crates.io publisher metadata for cpufeatures
      published: null
      accessed: 2026-12-03
      quote: Lightweight runtime CPU feature detection for aarch64, loongarch64, and x86/x86_64 targets, with no_std support and support for mobile targets including Android and
    - url: https://docs.rs/crate/cpufeatures/0.3.2
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: |-
        Lightweight runtime CPU feature detection for aarch64, loongarch64, and x86/x86_64 targets,
        with no_std support and support for mobile targets including Android and iOS
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for cpufeatures
      published: null
      accessed: 2026-12-03
      quote: Lightweight runtime CPU feature detection for aarch64, loongarch64, and x86/x86_64 targets, with no_std support and support for mobile targets including Android and
    - url: https://docs.rs/crate/cpufeatures/0.3.2
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: |-
        Lightweight runtime CPU feature detection for aarch64, loongarch64, and x86/x86_64 targets,
        with no_std support and support for mobile targets including Android and iOS
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
