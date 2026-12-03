---
schema_version: 1
id: "reqwest"
name: "reqwest"
kind: "package"
ecosystem: "crates"
vendor: "seanmonstar"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "needs-info"
  since_version: null
  algorithm: null
  note: "Reqwest 0.13.5 defaults to Rustls. The resolved feature set and TLS provider determine whether the hybrid is preferred."
  sources:
    - url: "https://docs.rs/reqwest/0.13.5/reqwest/tls/"
      title: "reqwest 0.13.5 TLS documentation"
      published: null
      accessed: "2026-12-03"
      quote: "uses rustls"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from rustls or native-tls depending on version and features."
  sources:
    - url: "https://docs.rs/crate/reqwest/latest/features"
      title: "docs.rs · features"
      published: null
      accessed: "2026-12-03"
      quote: "rustls"
summary: "Check rustls or native-tls depending on version and features for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
---

Check rustls or native-tls depending on version and features for the effective algorithms.
