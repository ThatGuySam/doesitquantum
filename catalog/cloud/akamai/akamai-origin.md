---
schema_version: 1
id: "akamai-origin"
name: "Akamai edge to origin"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Akamai"
parent: "akamai"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "Post Quantum Cryptography to Origin"
  algorithm: "X25519MLKEM768"
  note: ""
  sources:
    - url: "https://techdocs.akamai.com/property-mgr/docs/pqc-origin"
      title: "Post Quantum Cryptography (PQC) to Origin"
      published: null
      accessed: "2026-12-03"
      quote: "Post Quantum Cryptography (PQC) to Origin is disabled by default."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Enable the origin behavior and SNI TLS extension, and offer X25519MLKEM768 on the origin."
last_verified: "2026-12-03"
confidence: "primary"
---

Enable the origin behavior and SNI TLS extension, and offer X25519MLKEM768 on the origin.
