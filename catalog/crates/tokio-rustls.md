---
schema_version: 1
id: "tokio-rustls"
name: "tokio-rustls"
kind: "package"
ecosystem: "crates"
vendor: "rustls"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Tokio Rustls wraps a configurable Rustls provider."
  sources:
    - url: "https://raw.githubusercontent.com/rustls/tokio-rustls/main/README.md"
      title: "Tokio Rustls README"
      published: null
      accessed: "2026-12-03"
      quote: "use tokio_rustls::rustls::crypto::aws_lc_rs::default_provider;"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Tokio Rustls wraps a configurable Rustls provider."
  sources:
    - url: "https://raw.githubusercontent.com/rustls/tokio-rustls/main/README.md"
      title: "Tokio Rustls README"
      published: null
      accessed: "2026-12-03"
      quote: "use tokio_rustls::rustls::crypto::aws_lc_rs::default_provider;"
summary: "Check rustls and its selected crypto provider for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
---

Check rustls and its selected crypto provider for the effective algorithms.
