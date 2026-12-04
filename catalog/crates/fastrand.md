---
schema_version: 3
description: A simple and fast random number generator.
description_source: https://crates.io/api/v1/crates/fastrand
latest_known_version: 2.5.0
latest_known_version_source: https://crates.io/api/v1/crates/fastrand
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: crates/fastrand
dependencies:
  - target: crates/getrandom
    constraint: ^0.4
    usage: possible
    source: https://crates.io/api/v1/crates/fastrand/2.5.0/dependencies
id: "fastrand"
name: "fastrand"
kind: "package"
ecosystem: "crates"
vendor: "smol-rs"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for fastrand"
      published: null
      accessed: "2026-12-03"
      quote: "A simple and fast random number generator"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for fastrand"
      published: null
      accessed: "2026-12-03"
      quote: "A simple and fast random number generator"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
