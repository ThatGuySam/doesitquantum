---
schema_version: 3
description: Cross-platform interface to the errno variable.
description_source: https://crates.io/api/v1/crates/errno
latest_known_version: 0.3.15
latest_known_version_source: https://crates.io/api/v1/crates/errno
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: crates/errno
dependencies:
  - target: crates/libc
    constraint: ^0.2
    usage: possible
    source: https://crates.io/api/v1/crates/errno/0.3.15/dependencies
  - target: crates/windows-sys
    constraint: ">=0.52, <0.62"
    usage: possible
    source: https://crates.io/api/v1/crates/errno/0.3.15/dependencies
id: "errno"
name: "errno"
kind: "package"
ecosystem: "crates"
vendor: "lambda-fairy"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for errno"
      published: null
      accessed: "2026-12-03"
      quote: "Cross-platform interface to the `errno` variable."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for errno"
      published: null
      accessed: "2026-12-03"
      quote: "Cross-platform interface to the `errno` variable."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
