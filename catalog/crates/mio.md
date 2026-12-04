---
schema_version: 3
description: Lightweight non-blocking I/O.
description_source: https://crates.io/api/v1/crates/mio
latest_known_version: 1.2.5
latest_known_version_source: https://crates.io/api/v1/crates/mio
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: crates/mio
dependencies:
  - target: crates/libc
    constraint: ^0.2.190
    usage: possible
    source: https://crates.io/api/v1/crates/mio/1.2.5/dependencies
  - target: crates/log
    constraint: ^0.4.8
    usage: possible
    source: https://crates.io/api/v1/crates/mio/1.2.5/dependencies
  - target: crates/wasi
    constraint: ^0.11.0
    usage: possible
    source: https://crates.io/api/v1/crates/mio/1.2.5/dependencies
  - target: crates/windows-sys
    constraint: ^0.61
    usage: possible
    source: https://crates.io/api/v1/crates/mio/1.2.5/dependencies
id: "mio"
name: "mio"
kind: "package"
ecosystem: "crates"
vendor: "tokio-rs"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for mio"
      published: null
      accessed: "2026-12-03"
      quote: "Lightweight non-blocking I/O."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for mio"
      published: null
      accessed: "2026-12-03"
      quote: "Lightweight non-blocking I/O."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
