---
schema_version: 3
description: The Bitcoin.com Wallet stores keys and sends and receives cryptocurrency.
description_source: https://support.bitcoin.com/en/articles/3542831-sending-bitcoin-btc
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "bitcoin-com-wallet"
name: "Bitcoin.com Wallet"
kind: "app"
ecosystem: "crypto"
vendor: "Bitcoin.com"
parent: null
uses_public_key_crypto: "yes"
summary: "Bitcoin.com Wallet follows the network's signing rules. The documented ordinary Bitcoin spending path uses Bitcoin signatures."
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
  note: "The rating covers ordinary Bitcoin spending from the app. Other supported chains have their own signing rules."
  sources:
    - url: "https://support.bitcoin.com/en/articles/3542831-sending-bitcoin-btc"
      title: "Bitcoin.com: Sending Bitcoin (BTC)"
      published: null
      accessed: "2026-12-03"
      quote: "Step-by-step instructions for sending BTC with the Bitcoin.com Wallet app"
    - url: "https://bips.dev/340/"
      title: "BIP 340: Schnorr Signatures for secp256k1"
      published: "2020-01-19"
      accessed: "2026-12-03"
      quote: "Bitcoin has traditionally used ECDSA signatures over the secp256k1 curve with SHA256 hashes for authenticating transactions."
headline_scope: wallet-signing
scope_sources:
  - url: https://support.bitcoin.com/en/articles/3542831-sending-bitcoin-btc
    title: 'Bitcoin.com: Sending Bitcoin (BTC)'
    published: null
    accessed: '2026-12-03'
    quote: Step-by-step instructions for sending BTC with the Bitcoin.com Wallet app
    id: signatures-1
  - url: https://bips.dev/340/
    title: 'BIP 340: Schnorr Signatures for secp256k1'
    published: '2020-01-19'
    accessed: '2026-12-03'
    quote: Bitcoin has traditionally used ECDSA signatures over the secp256k1 curve with SHA256 hashes for authenticating transactions.
    id: signatures-2
scopes:
  - id: wallet-signing
    label: Bitcoin.com Wallet Bitcoin spending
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
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: The rating covers ordinary Bitcoin spending from the app. Other supported chains have their own signing rules.
        basis: primary
        since_version: null
        algorithm: ECDSA (secp256k1)
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Bitcoin.com Wallet

Bitcoin.com Wallet follows the network's signing rules. The documented ordinary Bitcoin spending path uses Bitcoin signatures.

Network entries for the signing paths covered here.

- [Bitcoin](./bitcoin.md)
