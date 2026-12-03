---
schema_version: 1
id: "wolfssl"
name: "wolfSSL"
kind: "software"
ecosystem: "tool"
vendor: "wolfSSL"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "SecP256r1MLKEM768 or X25519MLKEM768"
  note: "Current client sends P-256 hybrid by default or X25519 hybrid in Curve25519 builds."
  sources:
    - url: "https://www.wolfssl.com/documentation/manuals/wolfssl/appendix09.html"
      title: "I. Experimenting with Post-Quantum Cryptography - wolfSSL Manual"
      published: null
      accessed: "2026-12-03"
      quote: "By default a wolfSSL client already sends a PQ/T hybrid key share"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA, SLH-DSA, LMS, XMSS"
  note: "Select the required build options."
  sources:
    - url: "https://www.wolfssl.com/documentation/manuals/wolfssl/appendix09.html"
      title: "I. Experimenting with Post-Quantum Cryptography - wolfSSL Manual"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA, SLH-DSA, LMS and XMSS are off by default."
summary: "Check the configure options used for the embedded build."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the configure options used for the embedded build.
