---
schema_version: 3
description: Ledger hardware wallets store private keys and sign cryptocurrency transactions.
description_source: https://developers.ledger.com/docs/device-app/references/cryptography-api-examples
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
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
headline_scope: wallet-signing
scope_sources:
  - url: https://developers.ledger.com/docs/device-app/references/cryptography-api-examples
    title: 'Ledger OS: cryptography API examples'
    published: null
    accessed: '2026-12-03'
    quote: It covers digital signatures (ECDSA with Secp256k1, EdDSA with Ed25519/Ed448, Schnorr/BIP-0340)
    id: signatures-1
  - url: https://github.com/LedgerHQ/app-bitcoin
    title: Ledger Bitcoin app
    published: null
    accessed: '2026-12-03'
    quote: Modern Bitcoin Application based on PSBT and Descriptors
    id: signatures-2
  - url: https://bips.dev/340/
    title: 'BIP 340: Schnorr Signatures for secp256k1'
    published: '2020-01-19'
    accessed: '2026-12-03'
    quote: Bitcoin has traditionally used ECDSA signatures over the secp256k1 curve with SHA256 hashes for authenticating transactions.
    id: signatures-4
  - url: https://www.ledger.com/blog-post-quantum-cryptography-ledger-sdk
    title: 'Ledger SDK: Post-Quantum Cryptography'
    published: null
    accessed: '2026-12-03'
    quote: 'Ledger has added two new algorithms in its SDK: These are called ML-KEM and ML-DSA.'
    id: signatures-3
scopes:
  - id: wallet-signing
    label: Ledger Bitcoin transaction signing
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
      - signatures-4
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: This rating covers Bitcoin transaction signing. Ledger's June 2026 SDK adds ML-DSA signing and ML-KEM key establishment for app developers.
          That SDK announcement covers primitives for apps. Production wallet-to-server key exchange and firmware update signing have separate scopes.
        basis: primary
        since_version: null
        algorithm: ECDSA and BIP 340 Schnorr (secp256k1)
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-4
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: sdk-kem
    label: Ledger SDK key encapsulation
    operation: kem
    plane: data
    applies_when: A Ledger application explicitly calling the SDK’s ML-KEM API.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - signatures-1
      - signatures-2
      - signatures-3
      - signatures-4
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: Ledger’s SDK offers ML-KEM when a developer selects it. The wallet transaction calculation uses its own scheme.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: sdk-signing
    label: Ledger SDK ML-DSA signing
    operation: signing
    plane: data
    applies_when: A Ledger application explicitly calling the SDK’s ML-DSA API.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - signatures-1
      - signatures-2
      - signatures-3
      - signatures-4
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: A developer can select the documented ML-DSA API separately from wallet spending.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Ledger hardware wallets

Ledger's Bitcoin spending signatures follow Bitcoin's rules. Ledger also ships ML-DSA and ML-KEM APIs in its developer SDK.

Network entries for the signing paths covered here.

- [Bitcoin](./bitcoin.md)
