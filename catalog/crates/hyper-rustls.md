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
