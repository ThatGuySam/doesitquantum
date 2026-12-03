---
schema_version: 1
id: "s2n-tls"
name: "s2n-tls"
kind: "package"
ecosystem: "crates"
vendor: "aws"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "0.3.5"
  algorithm: "hybrid ML-KEM"
  note: "Upstream native v1.5.6 added ML-KEM security policies and coincides with Rust 0.3.5. Select a compatible policy and provider."
  sources:
    - url: "https://github.com/aws/s2n-tls/releases/tag/v1.5.6"
      title: "aws/s2n-tls v1.5.6 release notes"
      published: "2024-10-23"
      accessed: "2026-12-03"
      quote: "Add new MLKEM TLS Policies"
signatures:
  status: "pq-opt-in"
  since_version: "0.3.20"
  algorithm: "ML-DSA"
  note: "Select a compatible provider and certificate policy. Native s2n-tls v1.5.19 added the support."
  sources:
    - url: "https://docs.rs/crate/s2n-tls-sys/0.3.20/source/lib/tls/s2n_signature_scheme.c"
      title: "docs.rs · s2n_signature_scheme.c"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA"
    - url: "https://github.com/aws/s2n-tls/releases/tag/v1.5.19"
      title: "aws/s2n-tls v1.5.19 release notes"
      published: "2025-05-22"
      accessed: "2026-12-03"
      quote: "Adds support for post-quantum ML-DSA certificates"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
