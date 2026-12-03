---
schema_version: 1
id: "bnb-smart-chain"
name: "BNB Smart Chain"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "BNB Smart Chain uses secp256k1 ECDSA for ordinary transactions."
last_verified: "2026-12-03"
confidence: "primary"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This field covers the ledger itself. Peer transport is outside the rating."
  sources: []
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "ECDSA (secp256k1)"
  note: "BNB Chain's May 2026 migration report evaluates ML-DSA-44 transaction signatures and post-quantum vote aggregation on a modified client. The evaluation has a separate scope from deployed BSC transaction rules."
  sources:
    - url: "https://raw.githubusercontent.com/bnb-chain/bsc/master/crypto/signature_cgo.go"
      title: "BNB Smart Chain signing implementation"
      published: null
      accessed: "2026-12-03"
      quote: "Sign calculates an ECDSA signature."
    - url: "https://www.bnbchain.org/en/blog/bsc-post-quantum-cryptography-migration-report"
      title: "BNB Chain: BSC Post-Quantum Cryptography Migration Report"
      published: "2026-05-14"
      accessed: "2026-12-03"
      quote: "ECDSA (secp256k1)"
---

# BNB Smart Chain

BNB Smart Chain uses secp256k1 ECDSA for ordinary transactions.
