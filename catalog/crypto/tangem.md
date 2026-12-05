---
schema_version: 3
description: Tangem is a hardware cryptocurrency wallet that holds keys on cards or other devices.
description_source: https://tangem.com/en-GB/learning-hub/post/seedless-wallets/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "tangem"
name: "Tangem Wallet"
kind: "app"
ecosystem: "crypto"
vendor: "Tangem"
parent: null
uses_public_key_crypto: "yes"
summary: "Tangem documents secp256k1 ECDSA for its ordinary Bitcoin signing path."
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
  note: "The card signs transactions for the chosen network. Tangem documents AES-256 encryption for the card-to-app NFC link. The NFC transport and future network migrations have separate scopes from Bitcoin signing."
  sources:
    - url: "https://tangem.com/en-GB/learning-hub/post/seedless-wallets/"
      title: "Tangem: How Seedless Wallets Work"
      published: null
      accessed: "2026-12-03"
      quote: "uses an Elliptic Curve Digital Signature Algorithm (ECDSA) for Bitcoin and similar networks"
    - url: "https://tangem.com/en/learning-hub/post/how-does-tangem-nfc-work/"
      title: "Tangem: NFC communication"
      published: null
      accessed: "2026-12-03"
      quote: "AES-256-encrypted channel for all communication between the card and the Tangem app"
    - url: "https://bips.dev/340/"
      title: "BIP 340: Schnorr Signatures for secp256k1"
      published: "2020-01-19"
      accessed: "2026-12-03"
      quote: "Bitcoin has traditionally used ECDSA signatures over the secp256k1 curve with SHA256 hashes for authenticating transactions."
headline_scope: wallet-signing
scope_sources:
  - url: https://tangem.com/en-GB/learning-hub/post/seedless-wallets/
    title: 'Tangem: How Seedless Wallets Work'
    published: null
    accessed: '2026-12-03'
    quote: uses an Elliptic Curve Digital Signature Algorithm (ECDSA) for Bitcoin and similar networks
    id: signatures-1
  - url: https://bips.dev/340/
    title: 'BIP 340: Schnorr Signatures for secp256k1'
    published: '2020-01-19'
    accessed: '2026-12-03'
    quote: Bitcoin has traditionally used ECDSA signatures over the secp256k1 curve with SHA256 hashes for authenticating transactions.
    id: signatures-3
scopes:
  - id: wallet-signing
    label: Tangem Bitcoin spending
    operation: wallet-signing
    plane: at-rest
    applies_when: Signing the named blockchain transaction with the wallet’s ordinary account or spending key. Device identity, backups and network connections
      are separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - signatures-1
      - signatures-3
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: The card signs transactions for the chosen network. Tangem documents AES-256 encryption for the card-to-app NFC link. The NFC transport and
          future network migrations have separate scopes from Bitcoin signing.
        basis: primary
        since_version: null
        algorithm: ECDSA (secp256k1)
        source_refs:
          - signatures-1
          - signatures-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Tangem Wallet

Tangem documents secp256k1 ECDSA for its ordinary Bitcoin signing path.

Network entries for the signing paths covered here.

- [Bitcoin](./bitcoin.md)
