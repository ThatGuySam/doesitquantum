---
schema_version: 1
id: "aws-lc-rs"
name: "aws-lc-rs"
kind: "package"
ecosystem: "crates"
vendor: "aws"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "1.10.0"
  algorithm: "ML-KEM"
  note: "Use the KEM API. It stabilized in 1.12.0."
  sources:
    - url: "https://github.com/aws/aws-lc-rs/releases/tag/v1.10.0"
      title: "aws/aws-lc-rs v1.10.0 release notes"
      published: "2024-10-03"
      accessed: "2026-12-03"
      quote: "Added support for ML-KEM 512, 768, and 1024"
signatures:
  status: "pq-opt-in"
  since_version: "1.13.0"
  algorithm: "ML-DSA"
  note: "First shipped in the unstable module and stabilized in 1.18.0."
  sources:
    - url: "https://github.com/aws/aws-lc-rs/releases/tag/v1.13.0"
      title: "aws/aws-lc-rs v1.13.0 release notes"
      published: "2025-04-01"
      accessed: "2026-12-03"
      quote: "ML-DSA support in `unstable` module"
    - url: "https://github.com/aws/aws-lc-rs/releases/tag/v1.18.0"
      title: "AWS-LC Rust 1.18.0 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "The ML-DSA signature APIs are now stable"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "github.com/aws"
statements:
  - url: "https://github.com/aws/aws-lc-rs/releases/tag/v1.18.0"
    title: "AWS-LC for Rust 1.18.0 release notes"
    published: "2026-08-07"
    accessed: "2026-12-03"
    quote: "The ML-DSA signature APIs are now stable"
    publisher: "AWS"
    kind: "release-notes"
  - url: "https://github.com/aws/aws-lc-rs/releases/tag/v1.10.0"
    title: "Release aws-lc-rs v1.10.0 · aws/aws-lc-rs"
    publisher: "aws"
    published: "2024-10-03"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "Added support for ML-KEM 512, 768, and 1024"
---

Check the recorded algorithm, minimum version and provider for the feature you use.

## Official statements

- [AWS-LC for Rust 1.18.0 release notes](<https://github.com/aws/aws-lc-rs/releases/tag/v1.18.0>) · 2026-08-07
- [Release aws-lc-rs v1.10.0 · aws/aws-lc-rs](<https://github.com/aws/aws-lc-rs/releases/tag/v1.10.0>) · 2024-10-03
