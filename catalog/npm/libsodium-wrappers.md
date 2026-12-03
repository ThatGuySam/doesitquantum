---
schema_version: 1
id: "libsodium-wrappers"
name: "libsodium-wrappers"
kind: "package"
ecosystem: "npm"
vendor: "jedisct1"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "0.8.3"
  algorithm: "ML-KEM-768 and X-Wing"
  note: "Use crypto_kem or the X-Wing API explicitly. The older crypto_kx path uses X25519."
  sources:
    - url: "https://cdn.jsdelivr.net/npm/libsodium-wrappers@0.8.3/dist/modules/libsodium-wrappers.js"
      title: "cdn.jsdelivr.net · libsodium-wrappers.js"
      published: null
      accessed: "2026-12-03"
      quote: "crypto_kem_xwing_keypair"
    - url: "https://github.com/jedisct1/libsodium.js/issues/365"
      title: "Closed upstream tracker"
      published: "2026-03-19"
      accessed: "2026-12-03"
      quote: "Is ML-KEM already usable?"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The documented signing API uses Ed25519."
  sources:
    - url: "https://doc.libsodium.org/public-key_cryptography/public-key_signatures"
      title: "doc.libsodium.org · public-key_signatures"
      published: null
      accessed: "2026-12-03"
      quote: "Ed25519"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
