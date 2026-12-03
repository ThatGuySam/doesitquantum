---
schema_version: 1
id: "rustls-post-quantum"
name: "rustls-post-quantum"
kind: "package"
ecosystem: "crates"
vendor: "rustls"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "0.2.0"
  algorithm: "X25519MLKEM768 and ML-KEM-768"
  note: "Select the provider. The earlier 0.1.0 release used draft Kyber."
  sources:
    - url: "https://github.com/rustls/rustls/releases/tag/rustls-post-quantum-v%2F0.2.0"
      title: "rustls/rustls rustls-post-quantum-v/0.2.0 release notes"
      published: "2024-12-11"
      accessed: "2026-12-03"
      quote: "Support MLKEM768 separately"
signatures:
  status: "pq-opt-in"
  since_version: "0.2.3"
  algorithm: "ML-DSA"
  note: "Experimental ML-DSA verification arrived in 0.2.3. Signing followed in 0.2.4 with aws-lc-rs-unstable."
  sources:
    - url: "https://github.com/rustls/rustls/releases/tag/rustls-post-quantum-v%2F0.2.4"
      title: "rustls/rustls rustls-post-quantum-v/0.2.4 release notes"
      published: "2025-09-23"
      accessed: "2026-12-03"
      quote: "Support using ML-DSA keys for signing when the aws-lc-rs-unstable feature is enabled."
    - url: "https://github.com/rustls/rustls/releases/tag/rustls-post-quantum-v/0.2.3"
      title: "rustls-post-quantum 0.2.3 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "Add unstable support for verifying experimental post-quantum ML-DSA signature schemes."
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "github.com/rustls"
statements:
  - url: "https://github.com/rustls/rustls/releases/tag/rustls-post-quantum-v%2F0.2.4"
    title: "Release rustls-post-quantum 0.2.4 · rustls/rustls"
    publisher: "rustls"
    published: null
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "Support using ML-DSA keys for signing when the aws-lc-rs-unstable feature is enabled."
---

Check the recorded algorithm, minimum version and provider for the feature you use.

## Official statements

- [Release rustls-post-quantum 0.2.4 · rustls/rustls](<https://github.com/rustls/rustls/releases/tag/rustls-post-quantum-v%2F0.2.4>) · read 2026-12-03
