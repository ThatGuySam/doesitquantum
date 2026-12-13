---
schema_version: 3
description: Derive(Error).
description_source: https://crates.io/api/v1/crates/thiserror
latest_known_version: 2.0.21
latest_known_version_source: https://crates.io/api/v1/crates/thiserror
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented operation does not open network connections or use public keys.
aliases: []
registry: crates/thiserror
dependencies:
  - target: crates/anyhow
    constraint: ^1.0.73
    usage: possible
    source: https://index.crates.io/th/is/thiserror
    basis: declared
    phase: build
  - target: crates/ref-cast
    constraint: ^1.0.18
    usage: possible
    source: https://index.crates.io/th/is/thiserror
    basis: declared
    phase: build
  - target: crates/rustversion
    constraint: ^1.0.13
    usage: possible
    source: https://index.crates.io/th/is/thiserror
    basis: declared
    phase: build
  - target: crates/thiserror-impl
    constraint: =2.0.21
    usage: runtime
    source: https://index.crates.io/th/is/thiserror
    basis: declared
    phase: runtime
  - target: crates/trybuild
    constraint: ^1.0.108
    usage: possible
    source: https://index.crates.io/th/is/thiserror
    basis: declared
    phase: build
id: "thiserror"
name: "thiserror"
kind: "package"
ecosystem: "crates"
vendor: "dtolnay"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for thiserror"
      published: null
      accessed: "2026-12-03"
      quote: "derive(Error)"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for thiserror"
      published: null
      accessed: "2026-12-03"
      quote: "derive(Error)"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
