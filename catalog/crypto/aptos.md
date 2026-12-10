---
schema_version: 3
description: Aptos is a blockchain for transactions and smart contracts.
description_source: https://aptos.dev/network/blockchain/accounts
latest_known_version: aptos-node-v1.50.1
latest_known_version_source: https://github.com/aptos-labs/aptos-core/releases/tag/aptos-node-v1.50.1
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "aptos"
name: "Aptos"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Aptos defaults to Ed25519 transaction signatures."
last_verified: "2026-12-09"
confidence: "primary"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This field covers the ledger itself. Peer transport is outside the rating."
  sources: []
signatures:
  status: not-pq
  since_version: null
  algorithm: Ed25519 (default), ECDSA (supported account modes)
  note: Accepted AIP-137 specifies SLH-DSA-SHA2-128s. On December 9, 2026, Aptos's public on-chain feature configuration showed feature 107 disabled on mainnet and enabled on testnet and devnet. On December 3 it had been disabled on testnet as well.
  sources:
    - url: https://aptos.dev/network/blockchain/accounts
      title: "Aptos documentation: Accounts"
      published: null
      accessed: 2026-12-03
      quote: The Aptos blockchain defaults to Ed25519 signature transactions.
    - url: https://github.com/aptos-foundation/AIPs/blob/main/aips/aip-137-post-quantum-aptos-accounts-via-slh-dsa-sha2-128s.md
      title: "AIP-137: Post-quantum Aptos accounts"
      published: null
      accessed: 2026-12-03
      quote: Post-quantum Aptos accounts via SLH-DSA-SHA2-128s signatures
    - url: https://raw.githubusercontent.com/aptos-labs/aptos-core/main/types/src/on_chain_config/aptos_features.rs
      title: "Aptos Core: on-chain feature registry"
      published: null
      accessed: 2026-12-03
      quote: SLH_DSA_SHA2_128S_SIGNATURE = 107,
headline_scope: transaction-signing
scope_sources:
  - url: https://aptos.dev/network/blockchain/accounts
    title: "Aptos documentation: Accounts"
    published: null
    accessed: 2026-12-03
    quote: The Aptos blockchain defaults to Ed25519 signature transactions.
    id: signatures-1
  - url: https://github.com/aptos-foundation/AIPs/blob/main/aips/aip-137-post-quantum-aptos-accounts-via-slh-dsa-sha2-128s.md
    title: "AIP-137: Post-quantum Aptos accounts"
    published: null
    accessed: 2026-12-03
    quote: Post-quantum Aptos accounts via SLH-DSA-SHA2-128s signatures
    id: signatures-2
  - url: https://raw.githubusercontent.com/aptos-labs/aptos-core/main/types/src/on_chain_config/aptos_features.rs
    title: "Aptos Core: on-chain feature registry"
    published: null
    accessed: 2026-12-03
    quote: SLH_DSA_SHA2_128S_SIGNATURE = 107,
    id: signatures-3
  - url: https://raw.githubusercontent.com/aptos-labs/aptos-core/aptos-node-v1.50.1/crates/aptos-crypto/src/noise.rs
    title: Aptos Noise handshake
    published: null
    accessed: 2026-12-10
    quote: Noise_IK_25519_AESGCM_SHA256
    id: mainnet-transport-1
scopes:
  - id: transaction-signing
    label: Aptos standard account transaction signing
    operation: transaction-signing
    plane: data
    applies_when: The documented transaction authorization or verification operation named in this scope. Node transport and other signature paths are separate.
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
        note: Accepted AIP-137 specifies SLH-DSA-SHA2-128s. On December 9, 2026, Aptos's public on-chain feature configuration showed feature 107 disabled on mainnet and enabled on testnet and devnet. On December 3 it had been disabled on testnet as well.
        basis: primary
        since_version: null
        algorithm: Ed25519 (default), ECDSA (supported account modes)
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: mainnet-transport
    label: Aptos node peer transport
    operation: node-transport
    plane: data
    applies_when: Aptos v1.50.1 nodes using the normal mainnet Noise peer transport.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - mainnet-transport-1
    claims:
      - role: peer
        capability: key_exchange
        status: not-pq
        note: The Aptos peer upgrader uses X25519 in its Noise IK handshake. RPC TLS is separate.
        basis: primary
        since_version: null
        algorithm: X25519 (Noise IK)
        source_refs:
          - mainnet-transport-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Aptos

Aptos defaults to Ed25519 transaction signatures.
