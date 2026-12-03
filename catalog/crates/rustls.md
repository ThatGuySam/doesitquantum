---
schema_version: 1
id: "rustls"
name: "rustls"
kind: "software"
ecosystem: "crates"
vendor: "rustls Project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "0.23.27"
  algorithm: "X25519MLKEM768"
  note: "inherits from: aws-lc via aws-lc-rs; rustls 0.23.22 added the built-in option and 0.23.27 prefers it with default features."
  sources:
    - url: "https://api.github.com/repos/rustls/rustls/releases/tags/v/0.23.27"
      title: "api.github.com/repos/rustls/rustls/releases/tags/v/0.23.27"
      published: "2025-05-05"
      accessed: "2026-12-03"
      quote: "Prefer post-quantum key exchange algorithms by default."
    - url: "https://raw.githubusercontent.com/rustls/rustls/v/0.23.27/rustls/src/crypto/aws_lc_rs/mod.rs"
      title: "raw.githubusercontent.com/rustls/rustls/v/0.23.27/rustls/src/crypto/aws_lc_rs/mod.rs"
      published: null
      accessed: "2026-12-03"
      quote: "#[cfg(feature = \"prefer-post-quantum\")] kx_group::X25519MLKEM768"
    - url: "https://docs.rs/rustls-post-quantum/latest/rustls_post_quantum/"
      title: "rustls_post_quantum - Rust"
      published: null
      accessed: "2026-12-03"
      quote: "In rustls 0.23.22 and later, you can use rustls’ prefer-post-quantum feature"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "Requires the separate rustls-post-quantum provider and its experimental feature."
  sources:
    - url: "https://docs.rs/rustls-post-quantum/latest/rustls_post_quantum/"
      title: "rustls_post_quantum - Rust"
      published: null
      accessed: "2026-12-03"
      quote: "aws-lc-rs-unstable: adds support for three variants of the experimental ML-DSA signature algorithm."
summary: "Check the selected crypto provider and Cargo features."
last_verified: "2026-12-03"
confidence: "unverified"
---

Check the selected crypto provider and Cargo features.
