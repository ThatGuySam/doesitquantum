---
schema_version: 3
description: Implementation detail of the thiserror crate.
description_source: https://crates.io/api/v1/crates/thiserror-impl
latest_known_version: 2.0.27
latest_known_version_source: https://index.crates.io/th/is/thiserror-impl
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-03
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented operation does not open network connections or use public keys.
aliases: []
registry: crates/thiserror-impl
dependencies:
  - target: crates/proc-macro2
    constraint: ^1.0.74
    usage: runtime
    source: https://index.crates.io/th/is/thiserror-impl
    basis: declared
    phase: runtime
  - target: crates/quote
    constraint: ^1.0.35
    usage: runtime
    source: https://index.crates.io/th/is/thiserror-impl
    basis: declared
    phase: runtime
  - target: crates/syn
    constraint: ^3
    usage: runtime
    source: https://index.crates.io/th/is/thiserror-impl
    basis: declared
    phase: runtime
    relationship: context
    scope: The manifest lists Syn as a normal dependency. Cargo omits Syn’s own test dependencies when building it here.
  - target: crates/unicode-ident
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/th/is/thiserror-impl
    basis: declared
    phase: runtime
id: "thiserror-impl"
name: "thiserror-impl"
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
      title: "crates.io publisher metadata for thiserror-impl"
      published: null
      accessed: "2026-12-03"
      quote: "Implementation detail of the `thiserror` crate"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for thiserror-impl"
      published: null
      accessed: "2026-12-03"
      quote: "Implementation detail of the `thiserror` crate"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
