---
schema_version: 3
description: Channels for asynchronous communication using futures-rs.
description_source: https://crates.io/api/v1/crates/futures-channel
latest_known_version: 0.3.34
latest_known_version_source: https://crates.io/api/v1/crates/futures-channel
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate supplies in-process channels for asynchronous tasks.
aliases: []
registry: crates/futures-channel
dependencies:
  - target: crates/futures-core
    constraint: ^0.3.34
    usage: runtime
    source: https://index.crates.io/fu/tu/futures-channel
    basis: declared
    phase: runtime
  - target: crates/futures-sink
    constraint: ^0.3.34
    usage: possible
    source: https://index.crates.io/fu/tu/futures-channel
    basis: declared
    phase: runtime
id: "futures-channel"
name: "futures-channel"
kind: "package"
ecosystem: "crates"
vendor: "rust-lang"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for futures-channel
      published: null
      accessed: 2026-12-03
      quote: Channels for asynchronous communication using futures-rs.
    - url: https://docs.rs/crate/futures-channel/0.3.34
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Channels for asynchronous communication using futures-rs.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for futures-channel
      published: null
      accessed: 2026-12-03
      quote: Channels for asynchronous communication using futures-rs.
    - url: https://docs.rs/crate/futures-channel/0.3.34
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Channels for asynchronous communication using futures-rs.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
