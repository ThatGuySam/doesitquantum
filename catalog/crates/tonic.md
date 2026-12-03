---
schema_version: 1
id: "tonic"
name: "tonic"
kind: "package"
ecosystem: "crates"
vendor: "grpc"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-opt-in"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "Enable TLS using tonic's tls-aws-lc feature and resolve Rustls 0.23.48 or later in the 0.23 series. The AWS-LC provider then prefers the hybrid with a compatible peer."
  sources:
    - url: "https://docs.rs/crate/tonic/latest/source/Cargo.toml"
      title: "Tonic 0.14.9 published feature manifest"
      published: null
      accessed: "2026-12-03"
      quote: "tls-aws-lc = [ \"_tls-any\", \"tokio-rustls/aws-lc-rs\", ]"
    - url: "https://github.com/rustls/rustls/releases/tag/v/0.23.48"
      title: "Rustls 0.23.48 release notes"
      published: "2026-12-03"
      accessed: "2026-12-03"
      quote: "The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from rustls when TLS features are enabled."
  sources:
    - url: "https://docs.rs/crate/tonic/latest/features"
      title: "docs.rs · features"
      published: null
      accessed: "2026-12-03"
      quote: "tls-aws-lc"
summary: "Check rustls when TLS features are enabled for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
---

Check rustls when TLS features are enabled for the effective algorithms.
