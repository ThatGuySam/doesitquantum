---
schema_version: 3
description: The powerfmt crate helps Rust programs format values with padding and alignment.
description_source: https://raw.githubusercontent.com/jhpratt/powerfmt/3dd45162a7e64d6b354675e4282d0550dce8bfc8/powerfmt/Cargo.toml
latest_known_version: 0.2.1
latest_known_version_source: https://index.crates.io/po/we/powerfmt
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-28
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The formatting utilities compute widths and align local values without network or public-key operations.
aliases: []
registry: crates/powerfmt
id: powerfmt
name: powerfmt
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
    - url: https://raw.githubusercontent.com/jhpratt/powerfmt/3dd45162a7e64d6b354675e4282d0550dce8bfc8/powerfmt/Cargo.toml
      title: powerfmt 0.2.1 package manifest
      published: null
      accessed: 2026-12-28
      quote: "`powerfmt` is a library that provides utilities for formatting values."
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/jhpratt/powerfmt/3dd45162a7e64d6b354675e4282d0550dce8bfc8/powerfmt/Cargo.toml
      title: powerfmt 0.2.1 package manifest
      published: null
      accessed: 2026-12-28
      quote: "`powerfmt` is a library that provides utilities for formatting values."
summary: Formatting values requires neither key exchange nor digital signatures.
last_verified: 2026-12-28
confidence: primary
upstream_url: https://github.com/jhpratt/powerfmt
dependencies:
  - target: crates/powerfmt-macros
    constraint: =0.1.1
    usage: possible
    source: https://index.crates.io/po/we/powerfmt
    basis: declared
    phase: runtime
---

Formatting values requires neither key exchange nor digital signatures.

The published manifest describes utilities for controlling minimum width and alignment.
