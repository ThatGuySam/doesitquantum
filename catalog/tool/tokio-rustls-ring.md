---
schema_version: 3
description: The Tokio Rustls ring feature enables the ring provider in Rustls.
description_source: https://raw.githubusercontent.com/rustls/tokio-rustls/v/0.26.4/Cargo.toml
latest_known_version: "0.26.6"
latest_known_version_source: https://crates.io/api/v1/crates/tokio-rustls
latest_known_version_checked: 2026-12-11
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: The Tokio Rustls ring feature enables the ring provider in Rustls.
aliases: []
id: tokio-rustls-ring
name: Tokio Rustls with ring
kind: software
ecosystem: tool
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The Tokio Rustls ring feature enables the ring provider in Rustls.
  sources:
    - url: https://raw.githubusercontent.com/rustls/tokio-rustls/v/0.26.4/Cargo.toml
      title: Tokio Rustls v0.26.4 ring feature
      published: null
      accessed: 2026-12-10
      quote: ring = ["rustls/ring"]
    - url: https://raw.githubusercontent.com/rustls/tokio-rustls/v/0.26.6/Cargo.toml
      title: "Tokio Rustls 0.26.6 ring feature manifest"
      published: null
      accessed: "2026-12-11"
      quote: "ring = [\"rustls/ring\"]"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The Tokio Rustls ring feature enables the ring provider in Rustls.
  sources:
    - url: https://raw.githubusercontent.com/rustls/tokio-rustls/v/0.26.4/Cargo.toml
      title: Tokio Rustls v0.26.4 ring feature
      published: null
      accessed: 2026-12-10
      quote: ring = ["rustls/ring"]
summary: The Tokio Rustls ring feature enables the ring provider in Rustls.
last_verified: 2026-12-11
confidence: primary
upstream_url: https://raw.githubusercontent.com/rustls/tokio-rustls/v/0.26.4/Cargo.toml
dependencies:
  - target: tool/rustls-ring
    constraint: Tokio Rustls 0.26 with the ring feature, when that Rustls crypto provider is selected
    usage: possible
    phase: runtime
    source: https://raw.githubusercontent.com/rustls/tokio-rustls/v/0.26.4/Cargo.toml
    basis: declared
---

The Tokio Rustls ring feature enables the ring provider in Rustls.
