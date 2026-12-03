---
schema_version: 1
id: "crypto/mldsa"
name: "crypto/mldsa"
kind: "package"
ecosystem: "go"
vendor: "Go project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://raw.githubusercontent.com/golang/go/go1.27.0/src/crypto/mldsa/mldsa.go"
      title: "raw.githubusercontent.com · mldsa.go"
      published: null
      accessed: "2026-12-03"
      quote: "Package mldsa implements the post-quantum ML-DSA signature scheme"
signatures:
  status: "pq-opt-in"
  since_version: "1.27"
  algorithm: "ML-DSA"
  note: "Go applications must call the ML-DSA API."
  sources:
    - url: "https://go.dev/doc/go1.27#crypto_mldsa"
      title: "go.dev · crypto_mldsa"
      published: null
      accessed: "2026-12-03"
      quote: "package implements the post-quantum ML-DSA signature"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
