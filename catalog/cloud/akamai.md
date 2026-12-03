---
schema_version: 1
id: "akamai"
name: "Akamai delivery"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Akamai"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Incoming and outgoing connections have different defaults."
  sources:
    - url: "https://techdocs.akamai.com/property-mgr/docs/pqc-client-to-edge"
      title: "Post Quantum Cryptography (PQC) Client to Edge"
      published: null
      accessed: "2026-12-03"
      quote: "enabled by default for all Enhanced TLS and Standard TLS hostnames"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "No. Akamai enables hybrid viewer TLS on eligible hostnames and requires a setting for origin TLS."
last_verified: "2026-12-03"
confidence: "unverified"
---

No. Akamai enables hybrid viewer TLS on eligible hostnames and requires a setting for origin TLS.
