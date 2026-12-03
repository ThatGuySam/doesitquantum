---
schema_version: 1
id: "jsonwebtoken"
name: "jsonwebtoken"
kind: "package"
ecosystem: "crates"
vendor: "Keats"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/jsonwebtoken"
      title: "crates.io publisher metadata for jsonwebtoken"
      published: null
      accessed: "2026-12-03"
      quote: "Create and decode JWTs in a strongly typed way."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The released algorithm enum lists classical and symmetric algorithms. ML-DSA is tracked in issue 534."
  sources:
    - url: "https://raw.githubusercontent.com/Keats/jsonwebtoken/master/src/algorithms.rs"
      title: "raw.githubusercontent.com · algorithms.rs"
      published: null
      accessed: "2026-12-03"
      quote: "pub enum Algorithm"
    - url: "https://github.com/Keats/jsonwebtoken/issues/534"
      title: "Open upstream tracker"
      published: "2026-08-12"
      accessed: "2026-12-03"
      quote: "Support for ML-DSA signed JWTs"
summary: "Check JWT signing and verification where this dependency is used."
last_verified: "2026-12-03"
confidence: "primary"
---

Check JWT signing and verification where this dependency is used.
