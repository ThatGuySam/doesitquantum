---
schema_version: 1
id: "near-protocol"
name: "NEAR Protocol"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "NEAR supports optional ML-DSA-65 transaction signatures alongside its existing elliptic-curve schemes."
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
  since_version: "nearcore 2.13.0"
  algorithm: "ML-DSA-65 (optional), Ed25519 and ECDSA (secp256k1)"
  note: "NEAR supports ML-DSA-65 access keys for transactions. The August 24, 2026 roadmap targets post-quantum consensus readiness by the end of 2027."
  sources:
    - url: "https://github.com/near/nearcore/blob/master/CHANGELOG.md#2130"
      title: "nearcore 2.13.0 changelog"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA-65 post-quantum signature scheme as a third transaction-signature and access-key scheme alongside ed25519 and secp256k1."
    - url: "https://www.near.org/blog/near-quantum-safe-roadmap"
      title: "NEAR: Quantum-Safe Roadmap"
      published: "2026-08-24"
      accessed: "2026-12-03"
      quote: "The Near One team currently expects a solution to be ready in 12 months, with post-quantum consensus ready by the end of 2027."
---

# NEAR Protocol

NEAR supports optional ML-DSA-65 transaction signatures alongside its existing elliptic-curve schemes.
