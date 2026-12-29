---
schema_version: 3
description: "Macros 1.1 implementation of #[derive(Serialize, Deserialize)]."
description_source: https://crates.io/api/v1/crates/serde_derive
latest_known_version: 1.0.230
latest_known_version_source: https://index.crates.io/se/rd/serde_derive
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented operation does not open network connections or use public keys.
aliases: []
registry: crates/serde_derive
dependencies:
  - target: crates/proc-macro2
    constraint: ^1.0.74
    usage: runtime
    source: https://index.crates.io/se/rd/serde_derive
    basis: declared
    phase: runtime
  - target: crates/quote
    constraint: ^1.0.35
    usage: runtime
    source: https://index.crates.io/se/rd/serde_derive
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1
    usage: possible
    source: https://index.crates.io/se/rd/serde_derive
    basis: declared
    phase: build
  - target: crates/syn
    constraint: ^3
    usage: runtime
    source: https://index.crates.io/se/rd/serde_derive
    basis: declared
    phase: runtime
    relationship: context
    scope: The manifest lists Syn as a normal dependency. Cargo omits Syn’s own test dependencies when building it here.
id: "serde_derive"
name: "serde_derive"
kind: "package"
ecosystem: "crates"
vendor: "serde-rs"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for serde_derive"
      published: null
      accessed: "2026-12-03"
      quote: "Macros 1.1 implementation of #[derive(Serialize, Deserialize)]"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for serde_derive"
      published: null
      accessed: "2026-12-03"
      quote: "Macros 1.1 implementation of #[derive(Serialize, Deserialize)]"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
