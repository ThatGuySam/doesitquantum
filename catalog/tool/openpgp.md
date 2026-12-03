---
schema_version: 1
id: "openpgp"
name: "OpenPGP"
kind: "protocol"
ecosystem: "tool"
vendor: "IETF"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-KEM + ECDH"
  note: "RFC 9980 defines composite encryption keys."
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc9980.txt"
      title: "IETF RFC 9980"
      published: null
      accessed: "2026-12-03"
      quote: "composite public key encryption based on ML-KEM"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA + ECC, SLH-DSA"
  note: "RFC 9980 defines additional signing key types."
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc9980.txt"
      title: "IETF RFC 9980"
      published: null
      accessed: "2026-12-03"
      quote: "composite public key signatures based on ML-DSA"
summary: "Choose a supported PQ recipient key and signing key separately."
last_verified: "2026-12-03"
confidence: "primary"
---

Choose a supported PQ recipient key and signing key separately.
