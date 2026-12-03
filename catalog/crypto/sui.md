---
schema_version: 1
id: "sui"
name: "Sui"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Sui's ordinary transaction authorization includes Ed25519, secp256k1 and secp256r1."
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
  algorithm: "Ed25519, ECDSA (secp256k1 and secp256r1)"
  note: "Sui's August 2026 plan targets SLH-DSA-SHA2-128s vaults for mainnet in 2026 and native ML-DSA-65 accounts for mainnet in Q1 2027, subject to review. The status covers currently documented native mainnet account signatures."
  sources:
    - url: "https://github.com/MystenLabs/ts-sdks/blob/main/packages/docs/content/sui/cryptography/keypairs.mdx"
      title: "Mysten Labs: Sui SDK keypairs"
      published: null
      accessed: "2026-12-03"
      quote: "To use the Ed25519 scheme"
    - url: "https://www.sui.io/blog/making-sui-quantum-ready"
      title: "Sui: Making Sui Quantum Ready"
      published: "2026-08-06"
      accessed: "2026-12-03"
      quote: "native account authentication on Mainnet targeted for Q1 2027."
---

# Sui

Sui's ordinary transaction authorization includes Ed25519, secp256k1 and secp256r1.
