---
schema_version: 1
id: "stellar"
name: "Stellar"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Stellar Protocol 30 supports ML-DSA verification for optional contract accounts. Ordinary network transaction signatures remain Ed25519."
last_verified: "2026-12-03"
confidence: "primary"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This field covers the ledger itself. Peer transport is outside the rating."
  sources: []
signatures:
  status: "pq-opt-in"
  since_version: "Protocol 30"
  algorithm: "ML-DSA-44 and ML-DSA-65 (contract authorization), Ed25519 (native transactions)"
  note: "Under CAP-0087 a contract account can require an ML-DSA signature. The public Horizon API reported Protocol 30 on mainnet on December 3, 2026. The Stellar Development Foundation's plan targets a native signer type for classic accounts in 2027."
  sources:
    - url: "https://stellar.org/blog/developers/introducing-bell-protocol-30-on-stellar"
      title: "Stellar Development Foundation: Bell, Protocol 30"
      published: null
      accessed: "2026-12-03"
      quote: "A custom account contract can now require a quantum-safe signature to spend"
    - url: "https://stellar.org/protocol-upgrades"
      title: "Stellar: Protocol Upgrades"
      published: null
      accessed: "2026-12-03"
      quote: "Network transaction signatures stay Ed25519 for now."
    - url: "https://stellar.org/blog/foundation-news/introducing-the-quantum-preparedness-plan"
      title: "Stellar Development Foundation: Quantum Preparedness Plan"
      published: null
      accessed: "2026-12-03"
      quote: "Add post-quantum signature verification to Soroban as native host functions, supporting ML-DSA-44 and ML-DSA-65"
---

# Stellar

Stellar Protocol 30 supports ML-DSA verification for optional contract accounts. Ordinary network transaction signatures remain Ed25519.
