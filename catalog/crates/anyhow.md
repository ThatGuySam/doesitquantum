---
schema_version: 3
description: Flexible concrete Error type built on std::error::Error.
description_source: https://crates.io/api/v1/crates/anyhow
latest_known_version: 1.0.105
latest_known_version_source: https://crates.io/api/v1/crates/anyhow
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented operation does not open network connections or use public keys.
aliases: []
registry: crates/anyhow
dependencies:
  - target: crates/futures
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/an/yh/anyhow
    basis: declared
    phase: build
  - target: crates/rustversion
    constraint: ^1.0.6
    usage: possible
    source: https://index.crates.io/an/yh/anyhow
    basis: declared
    phase: build
  - target: crates/syn
    constraint: ^3
    usage: possible
    source: https://index.crates.io/an/yh/anyhow
    basis: declared
    phase: build
    relationship: context
    scope: The manifest lists Syn as a development dependency. Cargo omits Syn’s own test dependencies when building it here.
  - target: crates/thiserror
    constraint: ^2
    usage: possible
    source: https://index.crates.io/an/yh/anyhow
    basis: declared
    phase: build
  - target: crates/trybuild
    constraint: ^1.0.125
    usage: possible
    source: https://index.crates.io/an/yh/anyhow
    basis: declared
    phase: build
id: "anyhow"
name: "anyhow"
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
      title: "crates.io publisher metadata for anyhow"
      published: null
      accessed: "2026-12-03"
      quote: "Flexible concrete Error type built on std::error::Error"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for anyhow"
      published: null
      accessed: "2026-12-03"
      quote: "Flexible concrete Error type built on std::error::Error"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
