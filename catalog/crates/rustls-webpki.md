---
schema_version: 1
id: "rustls-webpki"
name: "rustls-webpki"
kind: "package"
ecosystem: "crates"
vendor: "rustls"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/rustls-webpki"
      title: "crates.io publisher metadata for rustls-webpki"
      published: null
      accessed: "2026-12-03"
      quote: "Web PKI X.509 Certificate Verification."
signatures:
  status: "pq-opt-in"
  since_version: "0.103.4"
  algorithm: "ML-DSA"
  note: "First verified behind aws-lc-rs-unstable. The 0.103.14 release supports the stable provider APIs."
  sources:
    - url: "https://github.com/rustls/webpki/releases/tag/v%2F0.103.4"
      title: "rustls/webpki v/0.103.4 release notes"
      published: "2025-07-10"
      accessed: "2026-12-03"
      quote: "Add unstable support for the post-quantum ML-DSA signature algorithms when using aws-lc-rs."
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
