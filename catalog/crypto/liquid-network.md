---
schema_version: 1
id: "liquid-network"
name: "Liquid Network"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Liquid supports optional SHRINCS signature verification through Simplicity spending conditions."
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
  since_version: null
  algorithm: "SHRINCS (Simplicity contracts)"
  note: "Blockstream reported a post-quantum-signed Liquid mainnet transaction on March 3, 2026. The signature check belongs to the chosen spending contract. Federation signing and ordinary spend paths have a separate scope."
  sources:
    - url: "https://blog.blockstream.com/blockstream-research-demonstrates-quantum-resistant-transaction-signing-on-liquid-using-simplicity-smart-contracts"
      title: "Blockstream: Post-quantum signatures on Liquid"
      published: "2026-03-03"
      accessed: "2026-12-03"
      quote: "The verifier implements a variant of SHRINCS, a compact hash-based post-quantum signature scheme developed by Blockstream Research specifically for blockchain use cases."
    - url: "https://blockstream.com/quantum"
      title: "Blockstream: Bitcoin and quantum computing"
      published: null
      accessed: "2026-12-03"
      quote: "On March 3, 2026, we confirmed the first post-quantum-signed transaction on the Liquid Network."
---

# Liquid Network

Liquid supports optional SHRINCS signature verification through Simplicity spending conditions.
