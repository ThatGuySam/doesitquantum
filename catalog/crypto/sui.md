---
schema_version: 3
description: Sui is a blockchain whose accounts use keys to authorize transactions.
description_source: https://github.com/MystenLabs/ts-sdks/blob/main/packages/docs/content/sui/cryptography/keypairs.mdx
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "sui"
name: "Sui"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Sui's ordinary transaction authorization includes Ed25519, secp256k1 and secp256r1."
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
  algorithm: "Ed25519, ECDSA (secp256k1 and secp256r1)"
  note: "Sui reports native ML-DSA-65 accounts on testnet. Mainnet account authentication is targeted for Q1 2027 and mainnet quantum-safe vaults for the first half of 2027. The rating covers native mainnet account signatures."
  sources:
    - url: "https://github.com/MystenLabs/ts-sdks/blob/main/packages/docs/content/sui/cryptography/keypairs.mdx"
      title: "Mysten Labs: Sui SDK keypairs"
      published: null
      accessed: "2026-12-03"
      quote: "To use the Ed25519 scheme"
    - url: "https://www.sui.io/blog/making-sui-quantum-ready"
      title: "Sui: Making Sui Quantum Ready"
      published: "2026-08-06"
      accessed: "2026-12-03"
      quote: "native account authentication on Mainnet is targeted for Q1 2027."
headline_scope: transaction-signing
scope_sources:
  - url: https://github.com/MystenLabs/ts-sdks/blob/main/packages/docs/content/sui/cryptography/keypairs.mdx
    title: 'Mysten Labs: Sui SDK keypairs'
    published: null
    accessed: '2026-12-03'
    quote: To use the Ed25519 scheme
    id: signatures-1
  - url: https://www.sui.io/blog/making-sui-quantum-ready
    title: 'Sui: Making Sui Quantum Ready'
    published: '2026-08-06'
    accessed: '2026-12-03'
    quote: native account authentication on Mainnet is targeted for Q1 2027.
    id: signatures-2
scopes:
  - id: transaction-signing
    label: Sui ordinary account authorization
    operation: transaction-signing
    plane: data
    applies_when: The documented transaction authorization or verification operation named in this scope. Node transport and other signature paths are separate.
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
        note: Sui reports native ML-DSA-65 accounts on testnet. Mainnet account authentication is targeted for Q1 2027 and mainnet quantum-safe vaults for
          the first half of 2027. The rating covers native mainnet account signatures.
        basis: primary
        since_version: null
        algorithm: Ed25519, ECDSA (secp256k1 and secp256r1)
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Sui

Sui's ordinary transaction authorization includes Ed25519, secp256k1 and secp256r1.
