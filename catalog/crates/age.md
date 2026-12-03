---
schema_version: 1
id: "age"
name: "age"
kind: "package"
ecosystem: "crates"
vendor: "str4d"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "0.12.0"
  algorithm: "ML-KEM-768 with P-256 and X-Wing"
  note: "The first tagged recipient was encryption-only. Version 0.13.0 adds native X-Wing recipients and identities. Classical APIs remain enabled by default in that library release."
  sources:
    - url: "https://github.com/str4d/rage/releases/tag/v0.12.0"
      title: "str4d/rage v0.12.0 release notes"
      published: "2026-07-13"
      accessed: "2026-12-03"
      quote: "age::tagpq::Recipient"
    - url: "https://github.com/str4d/rage/releases/tag/v0.13.0"
      title: "rage and age 0.13.0 release notes"
      published: "2026-12-01"
      accessed: "2026-12-03"
      quote: "Support for new native age recipient types: age::pq::{Identity, Recipient}"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/age"
      title: "crates.io publisher metadata for age"
      published: null
      accessed: "2026-12-03"
      quote: "A simple, secure, and modern encryption library."
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
