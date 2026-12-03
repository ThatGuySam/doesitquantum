---
schema_version: 1
id: "hyper-rustls"
name: "hyper-rustls"
kind: "package"
ecosystem: "crates"
vendor: "rustls"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "needs-info"
  since_version: null
  algorithm: null
  note: "With AWS-LC, Rustls 0.23.48 prefers X25519MLKEM768 regardless of features. Earlier Rustls releases and custom providers can negotiate differently."
  sources:
    - url: "https://raw.githubusercontent.com/rustls/hyper-rustls/main/Cargo.toml"
      title: "hyper-rustls package manifest"
      published: null
      accessed: "2026-12-03"
      quote: "aws-lc-rs = [\"rustls/aws_lc_rs\"]"
    - url: "https://github.com/rustls/rustls/releases/tag/v/0.23.48"
      title: "Rustls 0.23.48 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The client defers to the configured Rustls provider and features."
  sources:
    - url: "https://raw.githubusercontent.com/rustls/hyper-rustls/main/Cargo.toml"
      title: "hyper-rustls package manifest"
      published: null
      accessed: "2026-12-03"
      quote: "aws-lc-rs = [\"rustls/aws_lc_rs\"]"
summary: "Check rustls and its selected crypto provider for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
---

Check rustls and its selected crypto provider for the effective algorithms.
