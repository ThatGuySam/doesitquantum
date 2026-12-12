---
schema_version: 3
description: Tangem is a hardware cryptocurrency wallet that holds keys on cards or other devices.
description_source: https://tangem.com/en-GB/learning-hub/post/seedless-wallets/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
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
summary: Tangem uses classical Diffie–Hellman for card-to-card backup and classical ECDSA for Bitcoin signatures. AES-256 on the NFC link does not change how transactions are signed. Other networks can differ.
last_verified: 2026-12-11
confidence: "primary"
key_exchange:
  status: not-pq
  since_version: null
  algorithm: Diffie–Hellman
  note: Tangem documents classical Diffie–Hellman for the secure channel between hardware-wallet devices during backup. The ordinary Bitcoin signing operation uses no key exchange. The phone-to-card NFC and app-to-server handshakes remain separate and unverified.
  sources:
    - url: https://tangem.com/en/blog/post/how-tangem-wallet-backs-up-private-keys/
      title: Tangem — How Tangem Wallet Backs Up Private Keys
      published: null
      accessed: 2026-12-11
      quote: then derive a shared encryption key using the Diffie-Hellman protocol.
    - url: https://tangem.com/en/learning-hub/post/how-does-tangem-nfc-work/
      title: Tangem — How Does Tangem NFC Work?
      published: null
      accessed: 2026-12-11
      quote: The communication channel between the Tangem app and card uses AES-256 encryption.
    - url: https://tangem.com/en/learning-hub/post/seedless-wallets/
      title: Tangem — How Seedless Wallets Work
      published: null
      accessed: 2026-12-11
      quote: The app prepares the unsigned transaction and sends it to the card via NFC.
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
headline_scope: device-backup
scope_sources:
  - url: https://tangem.com/en-GB/learning-hub/post/seedless-wallets/
    title: "Tangem: How Seedless Wallets Work"
    published: null
    accessed: 2026-12-03
    quote: uses an Elliptic Curve Digital Signature Algorithm (ECDSA) for Bitcoin and similar networks
    id: signatures-1
  - url: https://bips.dev/340/
    title: "BIP 340: Schnorr Signatures for secp256k1"
    published: 2020-01-19
    accessed: 2026-12-03
    quote: Bitcoin has traditionally used ECDSA signatures over the secp256k1 curve with SHA256 hashes for authenticating transactions.
    id: signatures-3
  - id: search-key-exchange-1
    url: https://tangem.com/en/blog/post/how-tangem-wallet-backs-up-private-keys/
    title: Tangem — How Tangem Wallet Backs Up Private Keys
    published: null
    accessed: 2026-12-11
    quote: then derive a shared encryption key using the Diffie-Hellman protocol.
  - id: search-key-exchange-3
    url: https://tangem.com/en/learning-hub/post/seedless-wallets/
    title: Tangem — How Seedless Wallets Work
    published: null
    accessed: 2026-12-11
    quote: The app prepares the unsigned transaction and sends it to the card via NFC.
scopes:
  - id: wallet-signing
    label: Tangem Bitcoin spending
    operation: wallet-signing
    plane: at-rest
    applies_when: Signing the named blockchain transaction with the wallet’s ordinary account or spending key. Device identity, backups and network connections are separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - signatures-1
      - signatures-3
      - search-key-exchange-3
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: The card signs transactions for the chosen network. Tangem documents AES-256 encryption for the card-to-app NFC link. The NFC transport and future network migrations have separate scopes from Bitcoin signing.
        basis: primary
        since_version: null
        algorithm: ECDSA (secp256k1)
        source_refs:
          - signatures-1
          - signatures-3
      - role: local
        capability: key_exchange
        status: not-applicable
        note: The Bitcoin spending operation uses the account signing key. The backup exchange is a separate operation.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-key-exchange-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: device-backup
    label: Tangem hardware-wallet backup
    operation: device-pairing
    plane: data
    roles:
      - peer
    applies_when: Tangem uses classical Diffie–Hellman for card-to-card backups. Bitcoin transactions use ECDSA. The app’s connection to Tangem servers remains unverified.
    role_coverage: complete
    role_source_refs:
      - search-key-exchange-1
    claims:
      - role: peer
        capability: key_exchange
        status: not-pq
        note: The hardware-wallet devices derive a shared backup encryption key using classical Diffie–Hellman.
        basis: primary
        since_version: null
        algorithm: Diffie–Hellman
        source_refs:
          - search-key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Tangem Wallet

Tangem uses classical Diffie–Hellman for card-to-card backup and classical ECDSA for Bitcoin signatures. AES-256 on the NFC link does not change how transactions are signed. Other networks can differ.

Network entries for the signing paths covered here.

- [Bitcoin](./bitcoin.md)
