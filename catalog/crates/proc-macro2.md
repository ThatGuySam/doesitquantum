---
schema_version: 3
description: This crate provides Rust token and syntax types for libraries that work with procedural macros.
description_source: https://crates.io/api/v1/crates/proc-macro2
latest_known_version: 1.0.107
latest_known_version_source: https://crates.io/api/v1/crates/proc-macro2
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented operation does not open network connections or use public keys.
aliases: []
registry: crates/proc-macro2
dependencies:
  - target: crates/flate2
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/pr/oc/proc-macro2
    basis: declared
    phase: build
  - target: crates/quote
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/pr/oc/proc-macro2
    basis: declared
    phase: build
  - target: crates/rayon
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/pr/oc/proc-macro2
    basis: declared
    phase: build
  - target: crates/rustversion
    constraint: ^1
    usage: possible
    source: https://index.crates.io/pr/oc/proc-macro2
    basis: declared
    phase: build
  - target: crates/tar
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/pr/oc/proc-macro2
    basis: declared
    phase: build
  - target: crates/unicode-ident
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/pr/oc/proc-macro2
    basis: declared
    phase: runtime
id: "proc-macro2"
name: "proc-macro2"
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
      title: "crates.io publisher metadata for proc-macro2"
      published: null
      accessed: "2026-12-03"
      quote: "A substitute implementation of the compiler's `proc_macro` API to decouple token-based libraries from the procedural macro use case."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for proc-macro2"
      published: null
      accessed: "2026-12-03"
      quote: "A substitute implementation of the compiler's `proc_macro` API to decouple token-based libraries from the procedural macro use case."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
