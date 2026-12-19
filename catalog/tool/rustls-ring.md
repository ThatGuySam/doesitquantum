---
schema_version: 3
description: The Rustls ring provider uses the ring cryptography crate for TLS operations.
description_source: https://raw.githubusercontent.com/rustls/rustls/v/0.23.35/rustls/Cargo.toml
latest_known_version: "0.23.49"
latest_known_version_source: https://crates.io/api/v1/crates/rustls
latest_known_version_checked: 2026-12-19
status_changed: 2026-12-11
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
  status: not-pq
  since_version: null
  algorithm: null
  note: Rustls 0.23.48 deprecates its ring provider because it does not support post-quantum algorithms.
  sources:
    - url: https://raw.githubusercontent.com/rustls/rustls/v/0.23.35/rustls/Cargo.toml
      title: Rustls 0.23.35 ring dependency
      published: null
      accessed: 2026-12-10
      quote: ring = ["dep:ring", "webpki/ring"]
    - url: https://github.com/rustls/rustls/releases/tag/v/0.23.48
      title: "Rustls 0.23.48 release notes"
      published: null
      accessed: "2026-12-11"
      quote: "rustls::crypto::ring::default_provider() is now deprecated, because ring does not support post-quantum algorithms."
    - url: https://raw.githubusercontent.com/rustls/rustls/v/0.23.49/rustls/src/crypto/ring/mod.rs
      title: "Rustls 0.23.49 ring provider source"
      published: null
      accessed: "2026-12-19"
      quote: "no support for post-quantum algorithms"
signatures:
  status: not-pq
  since_version: null
  algorithm: null
  note: Rustls 0.23.48 deprecates its ring provider because it does not support post-quantum algorithms.
  sources:
    - url: https://raw.githubusercontent.com/rustls/rustls/v/0.23.35/rustls/Cargo.toml
      title: Rustls 0.23.35 ring dependency
      published: null
      accessed: 2026-12-10
      quote: ring = ["dep:ring", "webpki/ring"]
    - url: https://github.com/rustls/rustls/releases/tag/v/0.23.48
      title: "Rustls 0.23.48 release notes"
      published: null
      accessed: "2026-12-11"
      quote: "rustls::crypto::ring::default_provider() is now deprecated, because ring does not support post-quantum algorithms."
    - url: https://raw.githubusercontent.com/rustls/rustls/v/0.23.49/rustls/src/crypto/ring/mod.rs
      title: "Rustls 0.23.49 ring provider source"
      published: null
      accessed: "2026-12-19"
      quote: "no support for post-quantum algorithms"
summary: Rustls 0.23.48 deprecates its ring provider because it does not support post-quantum algorithms.
last_verified: 2026-12-19
confidence: primary
upstream_url: https://raw.githubusercontent.com/rustls/rustls/v/0.23.35/rustls/Cargo.toml
dependencies:
  - target: crates/ring
    constraint: Only when the rustls::crypto::ring provider is selected
    usage: possible
    phase: runtime
    source: https://raw.githubusercontent.com/rustls/rustls/v/0.23.35/rustls/Cargo.toml
    basis: declared
statement_hosts:
  - crates.io
statements:
  - url: https://crates.io/api/v1/crates/rustls
    title: Rustls 0.23.49 on crates.io
    publisher: crates.io
    kind: status
    published: null
    accessed: 2026-12-19
    quote: "\"max_stable_version\":\"0.23.49\""
---

The Rustls ring provider uses the ring cryptography crate for TLS operations.

Rustls 0.23.48 deprecates its ring provider because it does not support post-quantum algorithms.

## Official statements

- [Rustls 0.23.49 on crates.io](<https://crates.io/api/v1/crates/rustls>) · read 2026-12-19
