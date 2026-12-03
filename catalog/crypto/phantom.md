---
schema_version: 1
id: "phantom"
name: "Phantom"
kind: "app"
ecosystem: "crypto"
vendor: "Phantom"
parent: null
uses_public_key_crypto: "yes"
summary: "Phantom follows each network's signature rules for ordinary accounts. Solana uses Ed25519 and Ethereum uses secp256k1 ECDSA."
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
  algorithm: "Ed25519 and ECDSA (secp256k1)"
  note: "The Phantom Connect SDK documents transaction signing on Solana and Ethereum. The rating covers the ordinary account paths on those chains."
  sources:
    - url: "https://docs.phantom.com/sdks/browser-sdk/sign-and-send-transaction"
      title: "Phantom Connect: Sign and send transactions"
      published: null
      accessed: "2026-12-03"
      quote: "Sign and send transactions on Solana and Ethereum using the Phantom Connect Browser SDK."
    - url: "https://solana.com/developers/docs/core/transactions/transaction-structure#signatures"
      title: "Solana transaction structure"
      published: null
      accessed: "2026-12-03"
      quote: "is a 64-byte Ed25519 signature of the serialized"
    - url: "https://ethereum.org/roadmap/security/quantum-resistance/"
      title: "Post-quantum cryptography on Ethereum"
      published: null
      accessed: "2026-12-03"
      quote: "Every standard Ethereum account (externally owned account, or EOA) uses ECDSA on the secp256k1 curve to sign transactions."
---

# Phantom

Phantom follows each network's signature rules for ordinary accounts. Solana uses Ed25519 and Ethereum uses secp256k1 ECDSA.

Network entries for the signing paths covered here.

- [Solana](./solana.md)
- [Ethereum](./ethereum.md)
