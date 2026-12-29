---
schema_version: 3
description: The ctutils crate provides utilities for comparing and selecting values.
description_source: https://crates.io/api/v1/crates/ctutils/0.4.9
latest_known_version: 0.4.9
latest_known_version_source: https://index.crates.io/ct/ut/ctutils
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented helpers operate on values supplied by their caller.
aliases: []
registry: crates/ctutils
id: ctutils
name: ctutils
kind: package
ecosystem: crates
vendor: RustCrypto
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  note: The documented helpers operate on values supplied by their caller.
  since_version: null
  algorithm: null
  sources:
    - url: https://crates.io/api/v1/crates/ctutils/0.4.9
      title: ctutils 0.4.9 publisher description
      accessed: 2026-12-29
      published: 2026-12-06
      quote: Constant-time utility library with selection and equality testing support
signatures:
  status: not-applicable
  note: The documented helpers operate on values supplied by their caller.
  since_version: null
  algorithm: null
  sources:
    - url: https://crates.io/api/v1/crates/ctutils/0.4.9
      title: ctutils 0.4.9 publisher description
      accessed: 2026-12-29
      published: 2026-12-06
      quote: Constant-time utility library with selection and equality testing support
summary: The crate compares and selects values locally. Protocol behavior depends on the code using those helpers.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: crates/cmov
    constraint: ^0.5.4
    usage: runtime
    source: https://index.crates.io/ct/ut/ctutils
    basis: declared
    phase: runtime
  - target: crates/proptest
    constraint: ^1.11
    usage: possible
    source: https://index.crates.io/ct/ut/ctutils
    basis: declared
    phase: build
  - target: crates/subtle
    constraint: ^2.6
    usage: possible
    source: https://index.crates.io/ct/ut/ctutils
    basis: declared
    phase: runtime
---

The crate compares and selects values locally. Protocol behavior depends on the code using those helpers.
