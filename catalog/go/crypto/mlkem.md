---
schema_version: 1
id: "crypto/mlkem"
name: "crypto/mlkem"
kind: "package"
ecosystem: "go"
vendor: "Go project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "1.24"
  algorithm: "ML-KEM-768 and ML-KEM-1024"
  note: "Go applications must call the ML-KEM API."
  sources:
    - url: "https://go.dev/doc/go1.24#crypto-mlkem"
      title: "go.dev · crypto-mlkem"
      published: null
      accessed: "2026-12-03"
      quote: "ML-KEM-768 and ML-KEM-1024."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://raw.githubusercontent.com/golang/go/go1.24.0/src/crypto/mlkem/mlkem.go"
      title: "raw.githubusercontent.com · mlkem.go"
      published: null
      accessed: "2026-12-03"
      quote: "Package mlkem implements the quantum-resistant key encapsulation method"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
