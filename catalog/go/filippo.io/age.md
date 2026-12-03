---
schema_version: 1
id: "filippo.io/age"
name: "filippo.io/age"
kind: "package"
ecosystem: "go"
vendor: "FiloSottile"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "v1.3.0"
  algorithm: "X-Wing"
  note: "Use a post-quantum recipient in the library. The age-keygen command defaults to them from v1.4.0."
  sources:
    - url: "https://github.com/FiloSottile/age/releases/tag/v1.3.0"
      title: "FiloSottile/age v1.3.0 release notes"
      published: "2025-12-27"
      accessed: "2026-12-03"
      quote: "age now has native post-quantum recipients based on HPKE with a hybrid ML-KEM-768 KEM."
    - url: "https://github.com/FiloSottile/age/releases/tag/v1.4.0"
      title: "FiloSottile/age v1.4.0 release notes"
      published: "2026-12-01"
      accessed: "2026-12-03"
      quote: "now defaults to post-quantum keys."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/FiloSottile/age"
      title: "FiloSottile/age repository description"
      published: null
      accessed: "2026-12-03"
      quote: "A simple, modern and secure encryption tool (and Go library) with small explicit keys, no config options, and UNIX-style composability."
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
