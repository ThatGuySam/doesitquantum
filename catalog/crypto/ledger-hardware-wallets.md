---
schema_version: 1
id: "ledger-hardware-wallets"
name: "Ledger hardware wallets"
kind: "app"
ecosystem: "crypto"
vendor: "Ledger"
parent: null
uses_public_key_crypto: "yes"
summary: "Ledger's Bitcoin spending signatures follow Bitcoin's rules. Ledger also ships ML-DSA and ML-KEM APIs in its developer SDK."
last_verified: "2026-12-03"
confidence: "primary"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The wallet-to-server key exchange used in production is unverified."
  sources: []
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "ECDSA and BIP 340 Schnorr (secp256k1)"
  note: "This rating covers Bitcoin transaction signing. Ledger's June 2026 SDK adds ML-DSA signing and ML-KEM key establishment for app developers. That SDK announcement covers primitives for apps. Production wallet-to-server key exchange and firmware update signing have separate scopes."
  sources:
    - url: "https://developers.ledger.com/docs/device-app/references/cryptography-api-examples"
      title: "Ledger OS: cryptography API examples"
      published: null
      accessed: "2026-12-03"
      quote: "It covers digital signatures (ECDSA with Secp256k1, EdDSA with Ed25519/Ed448, Schnorr/BIP-0340)"
    - url: "https://github.com/LedgerHQ/app-bitcoin"
      title: "Ledger Bitcoin app"
      published: null
      accessed: "2026-12-03"
      quote: "Modern Bitcoin Application based on PSBT and Descriptors"
    - url: "https://www.ledger.com/blog-post-quantum-cryptography-ledger-sdk"
      title: "Ledger SDK: Post-Quantum Cryptography"
      published: null
      accessed: "2026-12-03"
      quote: "Ledger has added two new algorithms in its SDK: These are called ML-KEM and ML-DSA."
    - url: "https://bips.dev/340/"
      title: "BIP 340: Schnorr Signatures for secp256k1"
      published: "2020-01-19"
      accessed: "2026-12-03"
      quote: "Bitcoin has traditionally used ECDSA signatures over the secp256k1 curve with SHA256 hashes for authenticating transactions."
---

# Ledger hardware wallets

Ledger's Bitcoin spending signatures follow Bitcoin's rules. Ledger also ships ML-DSA and ML-KEM APIs in its developer SDK.

Network entries for the signing paths covered here.

- [Bitcoin](./bitcoin.md)
