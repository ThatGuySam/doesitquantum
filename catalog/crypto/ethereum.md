---
schema_version: 1
id: "ethereum"
name: "Ethereum"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Standard Ethereum accounts use secp256k1 ECDSA. Validators use BLS signatures."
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
  algorithm: "ECDSA (secp256k1) and BLS"
  note: "This covers standard externally owned accounts and validator consensus. Smart accounts can define their own authorization. Ethereum's roadmap identifies EIP-8141 as a candidate for native account abstraction and signature agility."
  sources:
    - url: "https://ethereum.org/roadmap/security/quantum-resistance/"
      title: "Post-quantum cryptography on Ethereum"
      published: null
      accessed: "2026-12-03"
      quote: "Every standard Ethereum account (externally owned account, or EOA) uses ECDSA on the secp256k1 curve to sign transactions."
    - url: "https://pq.ethereum.org/"
      title: "Ethereum Foundation: Post-Quantum Ethereum"
      published: null
      accessed: "2026-12-03"
      quote: "For Ethereum, this primarily affects EOA keys (secp256k1/ECDSA) and validator keys (BLS)."
---

# Ethereum

Standard Ethereum accounts use secp256k1 ECDSA. Validators use BLS signatures.
