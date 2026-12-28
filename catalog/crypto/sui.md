---
schema_version: 3
description: Sui is a blockchain whose accounts use keys to authorize transactions.
description_source: https://github.com/MystenLabs/ts-sdks/blob/main/packages/docs/content/sui/cryptography/keypairs.mdx
latest_known_version: mainnet-v1.85.3
latest_known_version_source: https://github.com/MystenLabs/sui/releases/tag/mainnet-v1.85.3
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-09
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
summary: "Sui mainnet accepts optional ML-DSA-65 account signatures from protocol version 145. Ed25519 and ECDSA remain available for ordinary accounts."
last_verified: "2026-12-09"
confidence: "primary"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This field covers the ledger itself. Peer transport is outside the rating."
  sources: []
signatures:
  status: pq-opt-in
  requires: [api-call]
  since_version: protocol version 145
  algorithm: ML-DSA-65 (optional), Ed25519, ECDSA (secp256k1 and secp256r1)
  note: Sui mainnet accepts optional ML-DSA-65 account signatures from protocol version 145. On December 9, 2026 Sui's public GraphQL endpoint reported mainnet at protocol version 145 with the mldsa65_auth feature flag enabled. New addresses can use an ML-DSA-65 key, and existing addresses can move to one through address aliases. Ed25519 and ECDSA remain available and accounts are not switched automatically. Validator protocol keys stay BLS12-381 and network keys stay Ed25519; post-quantum validator keys are a separate effort. Sui targets mainnet quantum-safe vaults for the first half of 2027.
  sources:
    - url: https://docs.sui.io/develop/transactions/transaction-auth/post-quantum-signatures
      title: "Sui Documentation: Post-Quantum Signatures"
      published: null
      accessed: 2026-12-09
      quote: Devnet and Testnet accept ML-DSA-65 signatures. Mainnet accepts them from protocol version 145.
    - url: https://github.com/MystenLabs/ts-sdks/blob/main/packages/docs/content/sui/cryptography/keypairs.mdx
      title: "Mysten Labs: Sui SDK keypairs"
      published: null
      accessed: 2026-12-09
      quote: to use the Ed25519 scheme
    - url: https://www.sui.io/blog/making-sui-quantum-ready
      title: "Sui: Making Sui Quantum Ready"
      published: 2026-08-06
      accessed: 2026-12-09
      quote: quantum-safe vaults are targeted for Mainnet in H1 2027
    - url: "https://raw.githubusercontent.com/MystenLabs/sui/mainnet-v1.85.3/crates/sui-e2e-tests/tests/rpc/v2/transaction_execution_service/mldsa65.rs"
      title: "Sui mainnet 1.85.3 transaction execution test"
      published: null
      accessed: "2026-12-28"
      quote: "let kp = SuiKeyPair::MLDSA65(MLDSA65KeyPair::generate(&mut rand::thread_rng()));"
headline_scope: transaction-signing
scope_sources:
  - url: https://docs.sui.io/develop/transactions/transaction-auth/post-quantum-signatures
    title: "Sui Documentation: Post-Quantum Signatures"
    published: null
    accessed: 2026-12-09
    quote: Devnet and Testnet accept ML-DSA-65 signatures. Mainnet accepts them from protocol version 145.
    id: signatures-1
  - url: https://github.com/MystenLabs/ts-sdks/blob/main/packages/docs/content/sui/cryptography/keypairs.mdx
    title: "Mysten Labs: Sui SDK keypairs"
    published: null
    accessed: 2026-12-09
    quote: to use the Ed25519 scheme
    id: signatures-2
  - url: https://www.sui.io/blog/making-sui-quantum-ready
    title: "Sui: Making Sui Quantum Ready"
    published: 2026-08-06
    accessed: 2026-12-09
    quote: quantum-safe vaults are targeted for Mainnet in H1 2027
    id: signatures-3
  - url: https://raw.githubusercontent.com/MystenLabs/sui/mainnet-v1.85.3/crates/sui-node/src/lib.rs
    title: Sui mainnet node networking
    published: null
    accessed: 2026-12-10
    quote: anemo_config.quic.unwrap_or_default()
    id: mainnet-transport-1
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/MystenLabs/sui/mainnet-v1.85.3/crates/sui-e2e-tests/tests/rpc/v2/transaction_execution_service/mldsa65.rs"
    title: "Sui mainnet 1.85.3 transaction execution test"
    published: null
    accessed: "2026-12-28"
    quote: "let kp = SuiKeyPair::MLDSA65(MLDSA65KeyPair::generate(&mut rand::thread_rng()));"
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
        status: pq-opt-in
        note: Sui mainnet accepts optional ML-DSA-65 account signatures from protocol version 145. On December 9, 2026 Sui's public GraphQL endpoint reported mainnet at protocol version 145 with the mldsa65_auth feature flag enabled. New addresses can use an ML-DSA-65 key, and existing addresses can move to one through address aliases. Ed25519 and ECDSA remain available and accounts are not switched automatically. Validator protocol keys stay BLS12-381 and network keys stay Ed25519; post-quantum validator keys are a separate effort. Sui targets mainnet quantum-safe vaults for the first half of 2027.
        basis: primary
        since_version: protocol version 145
        algorithm: ML-DSA-65 (optional), Ed25519, ECDSA (secp256k1 and secp256r1)
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: mainnet-transport
    label: Sui anemo node peering
    operation: node-transport
    plane: data
    applies_when: Sui mainnet v1.85.3 node-to-node anemo transport.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - mainnet-transport-1
    claims:
      - role: peer
        capability: key_exchange
        status: needs-info
        note: Sui nodes use anemo QUIC for this peer leg. The pinned anemo manifest enables rustls ring. The final resolved provider and deployed negotiated group remain unresolved.
        basis: primary
        since_version: null
        algorithm: QUIC (anemo)
        source_refs:
          - mainnet-transport-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Sui

Sui mainnet accepts optional ML-DSA-65 account signatures from protocol version 145. Ed25519 and ECDSA remain available for ordinary accounts.
