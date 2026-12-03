---
schema_version: 1
id: "i2p"
name: "I2P (Java router)"
kind: "software"
ecosystem: "tool"
vendor: "The Invisible Internet Project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "2.11.0"
  algorithm: "Hybrid ML-KEM + X25519"
  note: "This covers the end-to-end ratchet when the destination supports it. Router transport and tunnel construction have separate rollout schedules."
  sources:
    - url: "https://www.i2p.net/en/blog/2026/02/09/i2p-2.11.0-release/"
      title: "I2P 2.11.0 Release"
      published: "2026-02-09"
      accessed: "2026-12-03"
      quote: "Post-Quantum crypto is now enabled at the ratchet layer by default."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The cited documentation establishes key exchange. Evidence for post-quantum signatures is insufficient."
  sources: []
summary: "I2P enables post-quantum key agreement for compatible destination-to-destination sessions at the ratchet layer."
last_verified: "2026-12-03"
confidence: "primary"
---

I2P enables post-quantum key agreement for compatible destination-to-destination sessions at the ratchet layer.
