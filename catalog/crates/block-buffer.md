---
schema_version: 3
description: Buffer types for block processing of data.
description_source: https://crates.io/api/v1/crates/block-buffer
latest_known_version: 0.12.1
latest_known_version_source: https://crates.io/api/v1/crates/block-buffer
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: crates/block-buffer
dependencies:
  - target: crates/hybrid-array
    constraint: ^0.4
    usage: runtime
    source: https://crates.io/api/v1/crates/block-buffer/0.12.1/dependencies
  - target: crates/zeroize
    constraint: ^1.8
    usage: possible
    source: https://crates.io/api/v1/crates/block-buffer/0.12.1/dependencies
id: "block-buffer"
name: "block-buffer"
kind: "package"
ecosystem: "crates"
vendor: "RustCrypto"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for block-buffer"
      published: null
      accessed: "2026-12-03"
      quote: "Buffer types for block processing of data"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for block-buffer"
      published: null
      accessed: "2026-12-03"
      quote: "Buffer types for block processing of data"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-05"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
