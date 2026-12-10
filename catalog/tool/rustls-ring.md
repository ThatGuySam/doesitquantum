---
schema_version: 3
description: The Rustls ring provider uses the ring cryptography crate for TLS operations.
description_source: https://raw.githubusercontent.com/rustls/rustls/v/0.23.35/rustls/Cargo.toml
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: The Rustls ring provider uses the ring cryptography crate for TLS operations.
aliases: []
id: rustls-ring
name: Rustls with ring
kind: software
ecosystem: tool
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The Rustls ring provider uses the ring cryptography crate for TLS operations.
  sources:
    - url: https://raw.githubusercontent.com/rustls/rustls/v/0.23.35/rustls/Cargo.toml
      title: Rustls 0.23.35 ring dependency
      published: null
      accessed: 2026-12-10
      quote: ring = ["dep:ring", "webpki/ring"]
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The Rustls ring provider uses the ring cryptography crate for TLS operations.
  sources:
    - url: https://raw.githubusercontent.com/rustls/rustls/v/0.23.35/rustls/Cargo.toml
      title: Rustls 0.23.35 ring dependency
      published: null
      accessed: 2026-12-10
      quote: ring = ["dep:ring", "webpki/ring"]
summary: The Rustls ring provider uses the ring cryptography crate for TLS operations.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://raw.githubusercontent.com/rustls/rustls/v/0.23.35/rustls/Cargo.toml
dependencies:
  - target: crates/ring
    constraint: Only when the rustls::crypto::ring provider is selected
    usage: possible
    phase: runtime
    source: https://raw.githubusercontent.com/rustls/rustls/v/0.23.35/rustls/Cargo.toml
    basis: declared
---

The Rustls ring provider uses the ring cryptography crate for TLS operations.
