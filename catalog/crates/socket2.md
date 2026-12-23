---
schema_version: 3
description: Socket2 provides a Rust API for creating and configuring network sockets.
description_source: https://raw.githubusercontent.com/rust-lang/socket2/v0.6.7/src/lib.rs
latest_known_version: 0.6.7
latest_known_version_source: https://index.crates.io/so/ck/socket2
latest_known_version_checked: 2026-12-13
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: direct
  reason: This library creates and configures network sockets.
aliases: []
registry: crates/socket2
dependencies:
  - target: crates/libc
    constraint: ^0.2.190
    usage: possible
    source: https://index.crates.io/so/ck/socket2
    basis: declared
    phase: runtime
  - target: crates/windows-sys
    constraint: ">=0.60, <0.62"
    usage: possible
    source: https://index.crates.io/so/ck/socket2
    basis: declared
    phase: runtime
id: "socket2"
name: "socket2"
kind: "package"
ecosystem: "crates"
vendor: "rust-lang"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: needs-info
  since_version: null
  algorithm: null
  note: The package exposes network operations, and the source does not establish the negotiated key exchange.
  sources:
    - url: https://raw.githubusercontent.com/rust-lang/socket2/v0.6.7/src/lib.rs
      title: socket2 0.6.7 crate documentation
      published: null
      accessed: 2026-12-23
      quote: Utilities for creating and using sockets.
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://raw.githubusercontent.com/rust-lang/socket2/v0.6.7/src/lib.rs"
      title: "socket2 0.6.7 crate documentation"
      published: null
      accessed: "2026-12-23"
      quote: "Utilities for creating and using sockets."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-23"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
