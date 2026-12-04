---
schema_version: 3
description: A generic serialization/deserialization framework.
description_source: https://crates.io/api/v1/crates/serde
latest_known_version: 1.0.229
latest_known_version_source: https://crates.io/api/v1/crates/serde
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: crates/serde
dependencies:
  - target: crates/serde_core
    constraint: =1.0.229
    usage: runtime
    source: https://crates.io/api/v1/crates/serde/1.0.229/dependencies
  - target: crates/serde_derive
    constraint: ^1
    usage: possible
    source: https://crates.io/api/v1/crates/serde/1.0.229/dependencies
id: "serde"
name: "serde"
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
      title: "crates.io publisher metadata for serde"
      published: null
      accessed: "2026-12-03"
      quote: "A generic serialization/deserialization framework"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for serde"
      published: null
      accessed: "2026-12-03"
      quote: "A generic serialization/deserialization framework"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
