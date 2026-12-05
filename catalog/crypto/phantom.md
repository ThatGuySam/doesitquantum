---
schema_version: 3
description: Phantom is a wallet for managing blockchain accounts and signing transactions.
description_source: https://docs.phantom.com/sdks/browser-sdk/sign-and-send-transaction
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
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
headline_scope: wallet-signing
scope_sources:
  - url: https://docs.phantom.com/sdks/browser-sdk/sign-and-send-transaction
    title: 'Phantom Connect: Sign and send transactions'
    published: null
    accessed: '2026-12-03'
    quote: Sign and send transactions on Solana and Ethereum using the Phantom Connect Browser SDK.
    id: signatures-1
  - url: https://solana.com/developers/docs/core/transactions/transaction-structure#signatures
    title: Solana transaction structure
    published: null
    accessed: '2026-12-03'
    quote: is a 64-byte Ed25519 signature of the serialized
    id: signatures-2
  - url: https://ethereum.org/roadmap/security/quantum-resistance/
    title: Post-quantum cryptography on Ethereum
    published: null
    accessed: '2026-12-03'
    quote: Every standard Ethereum account (externally owned account, or EOA) uses ECDSA on the secp256k1 curve to sign transactions.
    id: signatures-3
scopes:
  - id: wallet-signing
    label: Phantom Solana and Ethereum transaction signing
    operation: wallet-signing
    plane: at-rest
    applies_when: Signing the named blockchain transaction with the wallet’s ordinary account or spending key. Device identity, backups and network connections
      are separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - signatures-1
      - signatures-2
      - signatures-3
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: The Phantom Connect SDK documents transaction signing on Solana and Ethereum. The rating covers the ordinary account paths on those chains.
        basis: primary
        since_version: null
        algorithm: Ed25519 and ECDSA (secp256k1)
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Phantom

Phantom follows each network's signature rules for ordinary accounts. Solana uses Ed25519 and Ethereum uses secp256k1 ECDSA.

Network entries for the signing paths covered here.

- [Solana](./solana.md)
- [Ethereum](./ethereum.md)
