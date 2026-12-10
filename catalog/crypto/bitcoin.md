---
schema_version: 3
description: Bitcoin is a peer-to-peer network for transferring and recording bitcoin.
description_source: https://bitcoin.org/en/how-it-works
latest_known_version: v32.1
latest_known_version_source: https://github.com/bitcoin/bitcoin/releases/tag/v32.1
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "bitcoin"
name: "Bitcoin"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Bitcoin uses secp256k1 ECDSA and Taproot Schnorr signatures for transaction spending."
last_verified: "2026-12-09"
confidence: "primary"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This field covers the ledger itself. Peer transport is outside the rating. The deployed BIP 324 v2 peer transport uses ephemeral secp256k1 ECDH."
  sources:
    - url: "https://bips.dev/324/#shared-secret-derivation"
      title: "BIP 324: Version 2 P2P Encrypted Transport Protocol"
      published: "2019-03-08"
      accessed: "2026-12-03"
      quote: "the initiator generates an ephemeral secp256k1 keypair"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "ECDSA and BIP 340 Schnorr (secp256k1)"
  note: "Legacy and SegWit v0 spends use ECDSA. Taproot uses Schnorr. BIP 360 (Pay-to-Merkle-Root, assigned December 2024) and BIP 361 (migration and legacy signature sunset, assigned February 2026) were drafts on December 3, 2026. BIP 360 proposes removing the Taproot key path for the new output type. BIP 361 depends on a future post-quantum output type."
  sources:
    - url: "https://bips.dev/340/"
      title: "BIP 340: Schnorr Signatures for secp256k1"
      published: "2020-01-19"
      accessed: "2026-12-03"
      quote: "Bitcoin has traditionally used ECDSA signatures over the secp256k1 curve with SHA256 hashes for authenticating transactions."
    - url: "https://bips.dev/340/#abstract"
      title: "BIP 340: Schnorr signature specification"
      published: null
      accessed: "2026-12-03"
      quote: "Schnorr signatures over the elliptic curve secp256k1"
    - url: "https://bips.dev/360/"
      title: "BIP 360: Pay-to-Merkle-Root (P2MR)"
      published: null
      accessed: "2026-12-03"
      quote: "Status: Draft"
    - url: "https://bips.dev/361/"
      title: "BIP 361: Post Quantum Migration and Legacy Signature Sunset"
      published: null
      accessed: "2026-12-03"
      quote: "Requires: TBD Post Quantum Signature BIP"
headline_scope: transaction-signing
scope_sources:
  - url: https://bips.dev/324/#shared-secret-derivation
    title: "BIP 324: Version 2 P2P Encrypted Transport Protocol"
    published: 2019-03-08
    accessed: 2026-12-03
    quote: the initiator generates an ephemeral secp256k1 keypair
    id: key-exchange-1
  - url: https://bips.dev/340/
    title: "BIP 340: Schnorr Signatures for secp256k1"
    published: 2020-01-19
    accessed: 2026-12-03
    quote: Bitcoin has traditionally used ECDSA signatures over the secp256k1 curve with SHA256 hashes for authenticating transactions.
    id: signatures-1
  - url: https://bips.dev/340/#abstract
    title: "BIP 340: Schnorr signature specification"
    published: null
    accessed: 2026-12-03
    quote: Schnorr signatures over the elliptic curve secp256k1
    id: signatures-2
  - url: https://bips.dev/360/
    title: "BIP 360: Pay-to-Merkle-Root (P2MR)"
    published: null
    accessed: 2026-12-03
    quote: "Status: Draft"
    id: signatures-3
  - url: https://bips.dev/361/
    title: "BIP 361: Post Quantum Migration and Legacy Signature Sunset"
    published: null
    accessed: 2026-12-03
    quote: "Requires: TBD Post Quantum Signature BIP"
    id: signatures-4
  - url: https://raw.githubusercontent.com/bitcoin/bips/master/bip-0324.mediawiki
    title: BIP 324 v2 transport
    published: null
    accessed: 2026-12-10
    quote: the initiator generates an ephemeral secp256k1 keypair
    id: mainnet-transport-1
scopes:
  - id: transaction-signing
    label: Bitcoin transaction signing
    operation: transaction-signing
    plane: data
    applies_when: The documented transaction authorization or verification operation named in this scope. Node transport and other signature paths are separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - signatures-2
      - signatures-3
      - signatures-4
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: Legacy and SegWit v0 spends use ECDSA. Taproot uses Schnorr. BIP 360 (Pay-to-Merkle-Root, assigned December 2024) and BIP 361 (migration and legacy signature sunset, assigned February 2026) were drafts on December 3, 2026. BIP 360 proposes removing the Taproot key path for the new output type. BIP 361 depends on a future post-quantum output type.
        basis: primary
        since_version: null
        algorithm: ECDSA and BIP 340 Schnorr (secp256k1)
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
          - signatures-4
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: mainnet-transport
    label: Bitcoin Core v2 peer transport
    operation: node-transport
    plane: data
    applies_when: Bitcoin Core peers that support BIP 324 negotiate v2. The legacy peer transport has no key exchange.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - mainnet-transport-1
    claims:
      - role: peer
        capability: key_exchange
        status: not-pq
        note: Bitcoin Core defaults to v2 encrypted P2P when the other node supports it. The BIP 324 handshake derives its shared secret from secp256k1. Legacy peers can still use cleartext v1.
        basis: primary
        since_version: null
        algorithm: secp256k1 ECDH (ElligatorSwift)
        source_refs:
          - mainnet-transport-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Bitcoin

Bitcoin uses secp256k1 ECDSA and Taproot Schnorr signatures for transaction spending.
