---
schema_version: 3
description: Import libs for Windows.
description_source: https://crates.io/api/v1/crates/windows-targets
latest_known_version: 0.53.5
latest_known_version_source: https://crates.io/api/v1/crates/windows-targets
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate distributes Windows import libraries for link-time use.
aliases: []
registry: crates/windows-targets
dependencies:
  - target: crates/windows-link
    constraint: ^0.2.1
    usage: possible
    source: https://index.crates.io/wi/nd/windows-targets
    basis: declared
    phase: runtime
  - target: crates/windows_aarch64_gnullvm
    constraint: ^0.53.0
    usage: possible
    source: https://index.crates.io/wi/nd/windows-targets
    basis: declared
    phase: runtime
  - target: crates/windows_aarch64_msvc
    constraint: ^0.53.0
    usage: possible
    source: https://index.crates.io/wi/nd/windows-targets
    basis: declared
    phase: runtime
  - target: crates/windows_i686_gnu
    constraint: ^0.53.0
    usage: possible
    source: https://index.crates.io/wi/nd/windows-targets
    basis: declared
    phase: runtime
  - target: crates/windows_i686_gnullvm
    constraint: ^0.53.0
    usage: possible
    source: https://index.crates.io/wi/nd/windows-targets
    basis: declared
    phase: runtime
  - target: crates/windows_i686_msvc
    constraint: ^0.53.0
    usage: possible
    source: https://index.crates.io/wi/nd/windows-targets
    basis: declared
    phase: runtime
  - target: crates/windows_x86_64_gnu
    constraint: ^0.53.0
    usage: possible
    source: https://index.crates.io/wi/nd/windows-targets
    basis: declared
    phase: runtime
  - target: crates/windows_x86_64_gnullvm
    constraint: ^0.53.0
    usage: possible
    source: https://index.crates.io/wi/nd/windows-targets
    basis: declared
    phase: runtime
  - target: crates/windows_x86_64_msvc
    constraint: ^0.53.0
    usage: possible
    source: https://index.crates.io/wi/nd/windows-targets
    basis: declared
    phase: runtime
id: "windows-targets"
name: "windows-targets"
kind: "package"
ecosystem: "crates"
vendor: "microsoft"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for windows-targets
      published: null
      accessed: 2026-12-03
      quote: Import libs for Windows
    - url: https://docs.rs/crate/windows-targets/0.53.5
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Import libs for Windows
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for windows-targets
      published: null
      accessed: 2026-12-03
      quote: Import libs for Windows
    - url: https://docs.rs/crate/windows-targets/0.53.5
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Import libs for Windows
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
