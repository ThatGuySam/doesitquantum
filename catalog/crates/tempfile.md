---
schema_version: 3
description: A library for managing temporary files and directories.
description_source: https://crates.io/api/v1/crates/tempfile
latest_known_version: 3.27.0
latest_known_version_source: https://crates.io/api/v1/crates/tempfile
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate creates local temporary files and directories.
aliases: []
registry: crates/tempfile
dependencies:
  - target: crates/doc-comment
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/te/mp/tempfile
    basis: declared
    phase: build
  - target: crates/fastrand
    constraint: ^2.1.1
    usage: runtime
    source: https://index.crates.io/te/mp/tempfile
    basis: declared
    phase: runtime
  - target: crates/getrandom
    constraint: ">=0.3.0, <0.5"
    usage: possible
    source: https://index.crates.io/te/mp/tempfile
    basis: declared
    phase: runtime
  - target: crates/once_cell
    constraint: ^1.19.0
    usage: runtime
    source: https://index.crates.io/te/mp/tempfile
    basis: declared
    phase: runtime
  - target: crates/rustix
    constraint: ^1.1.4
    usage: possible
    source: https://index.crates.io/te/mp/tempfile
    basis: declared
    phase: runtime
  - target: crates/windows-sys
    constraint: ">=0.52, <0.62"
    usage: possible
    source: https://index.crates.io/te/mp/tempfile
    basis: declared
    phase: runtime
id: "tempfile"
name: "tempfile"
kind: "package"
ecosystem: "crates"
vendor: "Stebalien"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for tempfile
      published: null
      accessed: 2026-12-03
      quote: A library for managing temporary files and directories.
    - url: https://docs.rs/crate/tempfile/3.27.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A library for managing temporary files and directories.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for tempfile
      published: null
      accessed: 2026-12-03
      quote: A library for managing temporary files and directories.
    - url: https://docs.rs/crate/tempfile/3.27.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A library for managing temporary files and directories.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
