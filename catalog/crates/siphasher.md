---
schema_version: 3
description: The siphasher crate computes keyed SipHash values in Rust.
description_source: https://raw.githubusercontent.com/jedisct1/rust-siphash/8c4b8af6f5b0d072af32639115f5812c83891028/README.md
latest_known_version: 1.0.6
latest_known_version_source: https://index.crates.io/si/ph/siphasher
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-28
applicability:
  value: not-applicable
  reason_code: symmetric-or-hash-only
  reason: The crate computes keyed hashes locally using a key supplied by its caller.
aliases: []
registry: crates/siphasher
id: siphasher
name: siphasher
kind: package
ecosystem: crates
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/jedisct1/rust-siphash/8c4b8af6f5b0d072af32639115f5812c83891028/README.md
      title: siphasher 1.0.6 README
      published: null
      accessed: 2026-12-28
      quote: SipHash-2-4 and SipHash-1-3 in Rust.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/jedisct1/rust-siphash/8c4b8af6f5b0d072af32639115f5812c83891028/README.md
      title: siphasher 1.0.6 README
      published: null
      accessed: 2026-12-28
      quote: SipHash-2-4 and SipHash-1-3 in Rust.
summary: Keyed hashing involves neither key exchange nor public-key signatures.
last_verified: 2026-12-28
confidence: primary
upstream_url: https://github.com/jedisct1/rust-siphash
dependencies:
  - target: crates/serde
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/si/ph/siphasher
    basis: declared
    phase: runtime
  - target: crates/serde_json
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/si/ph/siphasher
    basis: declared
    phase: runtime
---

Keyed hashing involves neither key exchange nor public-key signatures.

The caller is responsible for supplying the key.
