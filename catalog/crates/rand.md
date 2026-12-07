---
schema_version: 3
description: Random number generators and other randomness functionality.
description_source: https://crates.io/api/v1/crates/rand
latest_known_version: 0.10.4
latest_known_version_source: https://crates.io/api/v1/crates/rand
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: crates/rand
dependencies:
  - target: crates/chacha20
    constraint: ^0.10.0
    usage: possible
    source: https://crates.io/api/v1/crates/rand/0.10.4/dependencies
  - target: crates/getrandom
    constraint: ^0.4.0
    usage: possible
    source: https://crates.io/api/v1/crates/rand/0.10.4/dependencies
  - target: crates/rand_core
    constraint: ^0.10.0
    usage: runtime
    source: https://crates.io/api/v1/crates/rand/0.10.4/dependencies
  - target: crates/serde
    constraint: ^1.0.103
    usage: possible
    source: https://crates.io/api/v1/crates/rand/0.10.4/dependencies
id: "rand"
name: "rand"
kind: "package"
ecosystem: "crates"
vendor: "rust-random"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for rand"
      published: null
      accessed: "2026-12-03"
      quote: "Random number generators and other randomness functionality."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for rand"
      published: null
      accessed: "2026-12-03"
      quote: "Random number generators and other randomness functionality."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-07"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
