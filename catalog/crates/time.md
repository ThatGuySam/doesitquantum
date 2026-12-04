---
schema_version: 3
description: Date and time library.
description_source: https://crates.io/api/v1/crates/time
latest_known_version: 0.3.55
latest_known_version_source: https://crates.io/api/v1/crates/time
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: crates/time
dependencies:
  - target: crates/deranged
    constraint: ^0.5.8
    usage: runtime
    source: https://crates.io/api/v1/crates/time/0.3.55/dependencies
  - target: crates/js-sys
    constraint: ^0.3.58
    usage: possible
    source: https://crates.io/api/v1/crates/time/0.3.55/dependencies
  - target: crates/libc
    constraint: ^0.2.98
    usage: possible
    source: https://crates.io/api/v1/crates/time/0.3.55/dependencies
  - target: crates/num_threads
    constraint: ^0.1.2
    usage: possible
    source: https://crates.io/api/v1/crates/time/0.3.55/dependencies
  - target: crates/num-conv
    constraint: ^0.2.2
    usage: runtime
    source: https://crates.io/api/v1/crates/time/0.3.55/dependencies
  - target: crates/powerfmt
    constraint: ^0.2.0
    usage: runtime
    source: https://crates.io/api/v1/crates/time/0.3.55/dependencies
  - target: crates/quickcheck
    constraint: ^1.0.3
    usage: possible
    source: https://crates.io/api/v1/crates/time/0.3.55/dependencies
  - target: crates/rand
    constraint: ^0.10.1
    usage: possible
    source: https://crates.io/api/v1/crates/time/0.3.55/dependencies
  - target: crates/rand
    constraint: ^0.8.6
    usage: possible
    source: https://crates.io/api/v1/crates/time/0.3.55/dependencies
  - target: crates/rand
    constraint: ^0.9.4
    usage: possible
    source: https://crates.io/api/v1/crates/time/0.3.55/dependencies
  - target: crates/serde_core
    constraint: ^1.0.220
    usage: possible
    source: https://crates.io/api/v1/crates/time/0.3.55/dependencies
  - target: crates/time-core
    constraint: =0.1.9
    usage: runtime
    source: https://crates.io/api/v1/crates/time/0.3.55/dependencies
  - target: crates/time-macros
    constraint: =0.2.32
    usage: possible
    source: https://crates.io/api/v1/crates/time/0.3.55/dependencies
id: "time"
name: "time"
kind: "package"
ecosystem: "crates"
vendor: "time-rs"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for time"
      published: null
      accessed: "2026-12-03"
      quote: "Date and time library. Fully interoperable with the standard library. Mostly compatible with #![no_std]."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for time"
      published: null
      accessed: "2026-12-03"
      quote: "Date and time library. Fully interoperable with the standard library. Mostly compatible with #![no_std]."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
