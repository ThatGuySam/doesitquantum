---
schema_version: 1
id: "libsodium"
name: "libsodium"
kind: "software"
ecosystem: "tool"
vendor: "libsodium Project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "1.0.22"
  algorithm: "X-Wing, ML-KEM-768"
  note: "Select the new KEM API; the existing crypto_kx API uses X25519."
  sources:
    - url: "https://raw.githubusercontent.com/jedisct1/libsodium/master/ChangeLog"
      title: "raw.githubusercontent.com/jedisct1/libsodium/master/ChangeLog"
      published: null
      accessed: "2026-12-03"
      quote: "X-Wing, a hybrid KEM combining ML-KEM768 with X25519"
    - url: "https://doc.libsodium.org/key_exchange"
      title: "doc.libsodium.org/key_exchange"
      published: null
      accessed: "2026-12-03"
      quote: "X25519 key exchange operation"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The documented crypto_sign API uses Ed25519 or Ed25519ph."
  sources:
    - url: "https://doc.libsodium.org/public-key_cryptography/public-key_signatures"
      title: "Public-key signatures | The Sodium crypto library (libsodium)"
      published: null
      accessed: "2026-12-03"
      quote: "Edwards-Curve Digital Signature Algorithm (EdDSA)"
    - url: "https://doc.libsodium.org/public-key_cryptography/public-key_signatures"
      title: "Public-key signatures | The Sodium crypto library (libsodium)"
      published: null
      accessed: "2026-12-03"
      quote: "This uses the Ed25519ph signature system"
summary: "Changing the libsodium version alone does not change the crypto_kx wire protocol."
last_verified: "2026-12-03"
confidence: "primary"
---

Changing the libsodium version alone does not change the crypto_kx wire protocol.
