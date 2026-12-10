---
schema_version: 3
description: Bitcoin Core runs a Bitcoin node and verifies blocks and transactions.
description_source: https://github.com/bitcoin/bitcoin
latest_known_version: v32.1
latest_known_version_source: https://api.github.com/repos/bitcoin/bitcoin/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "bitcoin-core"
name: "Bitcoin Core"
kind: "software"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Bitcoin Core implements Bitcoin transaction signatures and the BIP 324 peer transport."
last_verified: "2026-12-09"
confidence: "primary"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: "ECDH (secp256k1)"
  note: "The v2 peer transport uses ephemeral secp256k1 ECDH on connections that negotiate v2. Bitcoin Core enabled v2 by default in 27.0."
  sources:
    - url: "https://bitcoincore.org/en/releases/27.0/"
      title: "Bitcoin Core 27.0 release notes"
      published: "2024-04-16"
      accessed: "2026-12-03"
      quote: "BIP324 v2 transport is now enabled by default."
    - url: "https://bips.dev/324/#shared-secret-derivation"
      title: "BIP 324: Version 2 P2P Encrypted Transport Protocol"
      published: "2019-03-08"
      accessed: "2026-12-03"
      quote: "the initiator generates an ephemeral secp256k1 keypair"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "ECDSA and BIP 340 Schnorr (secp256k1)"
  note: "Bitcoin Core signs Bitcoin transactions through its wallet and verifies them as a node. It uses libsecp256k1 for ECDSA and Schnorr."
  sources:
    - url: "https://raw.githubusercontent.com/bitcoin/bitcoin/master/src/key.cpp"
      title: "Bitcoin Core: wallet key signing implementation"
      published: null
      accessed: "2026-12-03"
      quote: "int ret = secp256k1_ecdsa_sign("
    - url: "https://bitcoincore.org/en/releases/22.0/"
      title: "Bitcoin Core 22.0 release notes"
      published: "2021-09-13"
      accessed: "2026-12-03"
      quote: "Basic Taproot signing support for descriptor wallets"
headline_scope: p2p-transport
scope_sources:
  - url: https://bitcoincore.org/en/releases/27.0/
    title: Bitcoin Core 27.0 release notes
    published: '2024-04-16'
    accessed: '2026-12-03'
    quote: BIP324 v2 transport is now enabled by default.
    id: key-exchange-1
  - url: https://bips.dev/324/#shared-secret-derivation
    title: 'BIP 324: Version 2 P2P Encrypted Transport Protocol'
    published: '2019-03-08'
    accessed: '2026-12-03'
    quote: the initiator generates an ephemeral secp256k1 keypair
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/bitcoin/bitcoin/master/src/key.cpp
    title: 'Bitcoin Core: wallet key signing implementation'
    published: null
    accessed: '2026-12-03'
    quote: int ret = secp256k1_ecdsa_sign(
    id: signatures-1
  - url: https://bitcoincore.org/en/releases/22.0/
    title: Bitcoin Core 22.0 release notes
    published: '2021-09-13'
    accessed: '2026-12-03'
    quote: Basic Taproot signing support for descriptor wallets
    id: signatures-2
scopes:
  - id: p2p-transport
    label: Bitcoin Core BIP 324 peer transport
    operation: p2p-transport
    plane: data
    applies_when: Bitcoin Core peers using BIP 324 v2 transport. Transaction signing is a separate operation.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - signatures-2
    claims:
      - role: peer
        capability: key_exchange
        status: not-pq
        note: The v2 peer transport uses ephemeral secp256k1 ECDH on connections that negotiate v2. Bitcoin Core enabled v2 by default in 27.0.
        basis: primary
        since_version: null
        algorithm: ECDH (secp256k1)
        source_refs:
          - key-exchange-1
          - key-exchange-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: transaction-signing
    label: Bitcoin Core transaction signing
    operation: transaction-signing
    plane: data
    applies_when: Bitcoin Core implements Bitcoin transaction signatures and the BIP 324 peer transport.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - signatures-2
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: Bitcoin Core signs Bitcoin transactions through its wallet and verifies them as a node. It uses libsecp256k1 for ECDSA and Schnorr.
        basis: primary
        since_version: null
        algorithm: ECDSA and BIP 340 Schnorr (secp256k1)
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: signatures
        group: libsecp256k1
        target: crypto/libsecp256k1
        version_constraint: Bundled libsecp256k1 in the documented Bitcoin Core source
        applies_when: Bitcoin Core implements Bitcoin transaction signatures and the BIP 324 peer transport.
        feature: Bitcoin Core transaction signature implementation
        source_refs:
          - signatures-1
        selection: selected
        evaluation:
          status: unresolved
          note: The wallet uses libsecp256k1 for secp256k1 transaction signatures.
---

# Bitcoin Core

Bitcoin Core implements Bitcoin transaction signatures and the BIP 324 peer transport.

- [Bitcoin network entry](./bitcoin.md)
