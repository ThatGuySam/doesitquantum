---
schema_version: 3
description: Quasi-quoting macro quote!(...).
description_source: https://crates.io/api/v1/crates/quote
latest_known_version: 1.0.47
latest_known_version_source: https://crates.io/api/v1/crates/quote
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented operation does not open network connections or use public keys.
aliases: []
registry: crates/quote
dependencies:
  - target: crates/proc-macro2
    constraint: ^1.0.80
    usage: runtime
    source: https://index.crates.io/qu/ot/quote
    basis: declared
    phase: runtime
  - target: crates/rustversion
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/qu/ot/quote
    basis: declared
    phase: build
  - target: crates/trybuild
    constraint: ^1.0.108
    usage: possible
    source: https://index.crates.io/qu/ot/quote
    basis: declared
    phase: build
id: "quote"
name: "quote"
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
      title: "crates.io publisher metadata for quote"
      published: null
      accessed: "2026-12-03"
      quote: "Quasi-quoting macro quote!(...)"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for quote"
      published: null
      accessed: "2026-12-03"
      quote: "Quasi-quoting macro quote!(...)"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
