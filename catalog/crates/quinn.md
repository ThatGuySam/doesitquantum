---
schema_version: 1
id: "quinn"
name: "quinn"
kind: "package"
ecosystem: "crates"
vendor: "quinn-rs"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "needs-info"
  since_version: null
  algorithm: null
  note: "Quinn’s default features select Rustls with ring. An AWS-LC build can offer X25519MLKEM768. Check the resolved Rustls version and provider."
  sources:
    - url: "https://docs.rs/crate/quinn/latest/features"
      title: "docs.rs · features"
      published: null
      accessed: "2026-12-03"
      quote: "rustls-aws-lc-rs"
    - url: "https://docs.rs/crate/quinn/0.11.12/source/Cargo.toml"
      title: "Quinn Cargo manifest"
      published: null
      accessed: "2026-12-03"
      quote: "\"runtime-tokio\", \"rustls-ring\", \"bloom\","
    - url: "https://github.com/rustls/rustls/releases/tag/v/0.23.48"
      title: "Rustls 0.23.48 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from rustls or a configured QUIC TLS backend."
  sources:
    - url: "https://docs.rs/crate/quinn/latest/features"
      title: "docs.rs · features"
      published: null
      accessed: "2026-12-03"
      quote: "rustls-aws-lc-rs"
summary: "Check rustls or a configured QUIC TLS backend for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
---

Check rustls or a configured QUIC TLS backend for the effective algorithms.
