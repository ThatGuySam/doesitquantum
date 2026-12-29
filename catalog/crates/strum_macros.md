---
schema_version: 3
description: Helpful macros for working with enums and strings.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.28.0
latest_known_version_source: https://index.crates.io/st/ru/strum_macros
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Derive macros for enum/string helpers; compile-time only.
aliases: []
registry: crates/strum_macros
id: strum_macros
name: strum_macros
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
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Derive macros for enum/string helpers; compile-time only.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/Peternator7/strum
dependencies:
  - target: crates/heck
    constraint: ^0.5.0
    usage: runtime
    source: https://index.crates.io/st/ru/strum_macros
    basis: declared
    phase: runtime
  - target: crates/proc-macro2
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/st/ru/strum_macros
    basis: declared
    phase: runtime
  - target: crates/quote
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/st/ru/strum_macros
    basis: declared
    phase: runtime
  - target: crates/syn
    constraint: ^2.0
    usage: runtime
    source: https://index.crates.io/st/ru/strum_macros
    basis: declared
    phase: runtime
    relationship: context
    scope: The manifest lists Syn as a normal dependency. This range is limited to Syn 2.x.
---

Derive macros for enum/string helpers; compile-time only.
