---
schema_version: 3
description: The Blockchain.com Wallet stores cryptocurrency keys and manages transactions.
description_source: https://support.blockchain.com/hc/en-us/articles/8997347711388-How-do-I-import-a-Bitcoin-address
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "blockchain-com-wallet"
name: "Blockchain.com DeFi Wallet"
kind: "app"
ecosystem: "crypto"
vendor: "Blockchain.com"
parent: null
uses_public_key_crypto: "yes"
summary: "Blockchain.com's self-custodial wallet follows network signing rules. Its ordinary Bitcoin transactions use Bitcoin signatures."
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
  algorithm: "ECDSA (secp256k1)"
  note: "The rating covers the Bitcoin signing path of DeFi Wallet. Blockchain.com's hosted Trading Account has a separate scope."
  sources:
    - url: "https://support.blockchain.com/hc/en-us/articles/8997347711388-How-do-I-import-a-Bitcoin-address"
      title: "Blockchain.com: Import a Bitcoin address"
      published: null
      accessed: "2026-12-03"
      quote: "Enter the private key, label (name) and choose the wallet"
    - url: "https://play.google.com/store/apps/details?id=piuk.blockchain.android"
      title: "Blockchain.com: Android app listing"
      published: null
      accessed: "2026-12-03"
      quote: "Send crypto securely anywhere, with support for multi-chain wallets"
    - url: "https://bips.dev/340/"
      title: "BIP 340: Schnorr Signatures for secp256k1"
      published: "2020-01-19"
      accessed: "2026-12-03"
      quote: "Bitcoin has traditionally used ECDSA signatures over the secp256k1 curve with SHA256 hashes for authenticating transactions."
headline_scope: wallet-signing
scope_sources:
  - url: https://support.blockchain.com/hc/en-us/articles/8997347711388-How-do-I-import-a-Bitcoin-address
    title: 'Blockchain.com: Import a Bitcoin address'
    published: null
    accessed: '2026-12-03'
    quote: Enter the private key, label (name) and choose the wallet
    id: signatures-1
  - url: https://play.google.com/store/apps/details?id=piuk.blockchain.android
    title: 'Blockchain.com: Android app listing'
    published: null
    accessed: '2026-12-03'
    quote: Send crypto securely anywhere, with support for multi-chain wallets
    id: signatures-2
  - url: https://bips.dev/340/
    title: 'BIP 340: Schnorr Signatures for secp256k1'
    published: '2020-01-19'
    accessed: '2026-12-03'
    quote: Bitcoin has traditionally used ECDSA signatures over the secp256k1 curve with SHA256 hashes for authenticating transactions.
    id: signatures-3
scopes:
  - id: wallet-signing
    label: Blockchain.com self-custodial Bitcoin spending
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
        note: The rating covers the Bitcoin signing path of DeFi Wallet. Blockchain.com's hosted Trading Account has a separate scope.
        basis: primary
        since_version: null
        algorithm: ECDSA (secp256k1)
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Blockchain.com DeFi Wallet

Blockchain.com's self-custodial wallet follows network signing rules. Its ordinary Bitcoin transactions use Bitcoin signatures.

Network entries for the signing paths covered here.

- [Bitcoin](./bitcoin.md)
