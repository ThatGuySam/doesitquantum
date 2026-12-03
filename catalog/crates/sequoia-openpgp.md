---
schema_version: 1
id: "sequoia-openpgp"
name: "sequoia-openpgp"
kind: "package"
ecosystem: "crates"
vendor: "Project maintainers"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "2.4.0"
  algorithm: "ML-KEM with X25519 or X448"
  note: "Use OpenSSL or the experimental RustCrypto backend and choose an RFC 9980 recipient. A PQ prerelease shipped as 2.2.0-pqc.1."
  sources:
    - url: "https://docs.rs/crate/sequoia-openpgp/2.4.0/source/NEWS"
      title: "docs.rs · Sequoia OpenPGP 2.4.0 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "Key6::generate_mlkem768_x25519"
    - url: "https://docs.rs/crate/sequoia-openpgp/2.2.0-pqc.1/source/NEWS"
      title: "docs.rs · NEWS"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA, SLH-DSA, and ML-KEM."
signatures:
  status: "pq-opt-in"
  since_version: "2.4.0"
  algorithm: "ML-DSA hybrids and SLH-DSA"
  note: "Choose a supported backend and a compatible signing key. A PQ prerelease shipped as 2.2.0-pqc.1."
  sources:
    - url: "https://docs.rs/crate/sequoia-openpgp/2.4.0/source/NEWS"
      title: "docs.rs · Sequoia OpenPGP 2.4.0 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA, SLH-DSA, and ML-KEM."
    - url: "https://docs.rs/crate/sequoia-openpgp/2.2.0-pqc.1/source/NEWS"
      title: "docs.rs · NEWS"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA, SLH-DSA, and ML-KEM."
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
