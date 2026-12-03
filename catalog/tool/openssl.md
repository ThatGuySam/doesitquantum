---
schema_version: 1
id: "openssl"
name: "OpenSSL"
kind: "software"
ecosystem: "tool"
vendor: "OpenSSL"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "3.5.0"
  algorithm: "X25519MLKEM768"
  note: "Earlier branches need the separate oqs-provider."
  sources:
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-support/"
      title: "Cloudflare: post-quantum interoperability matrix (lists this as supporting X25519MLKEM768)"
      published: "2026-06-24"
      accessed: "2026-12-03"
signatures:
  status: "pq-opt-in"
  since_version: "3.5.0"
  algorithm: "ML-DSA"
  note: "The library implements ML-DSA, but public certificates that use it are not available yet."
  sources:
    - url: "https://docs.openssl.org/3.6/man7/EVP_PKEY-ML-DSA/"
      title: "OpenSSL documentation: EVP_PKEY-ML-DSA"
      published: null
      accessed: "2026-12-03"
summary: "From 3.5.0 TLS clients and servers negotiate hybrid ML-KEM by default."
last_verified: "2026-12-03"
confidence: "primary"
---

From 3.5.0 TLS clients and servers negotiate hybrid ML-KEM by default.
