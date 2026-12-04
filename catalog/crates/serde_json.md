---
schema_version: 3
description: A JSON serialization file format.
description_source: https://crates.io/api/v1/crates/serde_json
latest_known_version: 1.0.154
latest_known_version_source: https://crates.io/api/v1/crates/serde_json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: crates/serde_json
dependencies:
  - target: crates/foldhash
    constraint: ^0.2
    usage: possible
    source: https://crates.io/api/v1/crates/serde_json/1.0.154/dependencies
  - target: crates/indexmap
    constraint: ^2.2.3
    usage: possible
    source: https://crates.io/api/v1/crates/serde_json/1.0.154/dependencies
  - target: crates/itoa
    constraint: ^1.0
    usage: runtime
    source: https://crates.io/api/v1/crates/serde_json/1.0.154/dependencies
  - target: crates/memchr
    constraint: ^2
    usage: runtime
    source: https://crates.io/api/v1/crates/serde_json/1.0.154/dependencies
  - target: crates/serde
    constraint: ^1.0.220
    usage: possible
    source: https://crates.io/api/v1/crates/serde_json/1.0.154/dependencies
  - target: crates/serde_core
    constraint: ^1.0.220
    usage: runtime
    source: https://crates.io/api/v1/crates/serde_json/1.0.154/dependencies
  - target: crates/zmij
    constraint: ^1.0
    usage: runtime
    source: https://crates.io/api/v1/crates/serde_json/1.0.154/dependencies
id: "serde_json"
name: "serde_json"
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
      title: "crates.io publisher metadata for serde_json"
      published: null
      accessed: "2026-12-03"
      quote: "A JSON serialization file format"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for serde_json"
      published: null
      accessed: "2026-12-03"
      quote: "A JSON serialization file format"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
