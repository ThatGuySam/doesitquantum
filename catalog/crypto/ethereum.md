---
schema_version: 3
description: Ethereum is a blockchain that runs smart contracts and applications.
description_source: https://ethereum.org/roadmap/security/quantum-resistance/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "ethereum"
name: "Ethereum"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Standard Ethereum accounts use secp256k1 ECDSA. Validators use BLS signatures."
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
  algorithm: ECDSA (secp256k1) and BLS
  note: This covers standard externally owned accounts and validator consensus. Smart accounts can define their own authorization. Ethereum's roadmap page lists EIP-8141 frame transactions for Hegotá, targeted for Q2 2027 with the date still open. On December 8, 2026 the Ethereum Foundation said it favors a Hegotá mainnet release in Q1 2027 to give the execution layer in-protocol post-quantum security, and that paths to a post-quantum consensus layer are still being explored. Its September 2026 priorities had targeted December 2029.
  sources:
    - url: https://ethereum.org/roadmap/security/quantum-resistance/
      title: Post-quantum cryptography on Ethereum
      published: null
      accessed: 2026-12-03
      quote: Every standard Ethereum account (externally owned account, or EOA) uses ECDSA on the secp256k1 curve to sign transactions.
    - url: https://pq.ethereum.org/
      title: "Ethereum Foundation: Post-Quantum Ethereum"
      published: null
      accessed: 2026-12-03
      quote: For Ethereum, this primarily affects EOA keys (secp256k1/ECDSA) and validator keys (BLS).
    - url: https://ethereum.org/roadmap/hegota/
      title: "Ethereum roadmap: Hegotá"
      published: null
      accessed: 2026-12-03
      quote: Q2 2027 · Date not yet confirmed
    - url: https://blog.ethereum.org/2026/09/07/protocol-priorities
      title: "Ethereum Foundation: Current and Emerging Priorities"
      published: 2026-09-07
      accessed: 2026-12-03
      quote: The post-quantum arc (as described in “II. The Plan” above) delivers the December 2029 commitment
    - url: https://blog.ethereum.org/en/2026/12/08/pqai-2
      title: "Ethereum Foundation: PQAI #2: Cryptographic War Mode"
      published: 2026-12-08
      accessed: 2026-12-09
      quote: The EF is in favor of targeting a release of Hegotá on Mainnet in Q1 2027.
headline_scope: transaction-signing
scope_sources:
  - url: https://ethereum.org/roadmap/security/quantum-resistance/
    title: Post-quantum cryptography on Ethereum
    published: null
    accessed: 2026-12-03
    quote: Every standard Ethereum account (externally owned account, or EOA) uses ECDSA on the secp256k1 curve to sign transactions.
    id: signatures-1
  - url: https://pq.ethereum.org/
    title: "Ethereum Foundation: Post-Quantum Ethereum"
    published: null
    accessed: 2026-12-03
    quote: For Ethereum, this primarily affects EOA keys (secp256k1/ECDSA) and validator keys (BLS).
    id: signatures-2
  - url: https://ethereum.org/roadmap/hegota/
    title: "Ethereum roadmap: Hegotá"
    published: null
    accessed: 2026-12-03
    quote: Q2 2027 · Date not yet confirmed
    id: signatures-3
  - url: https://blog.ethereum.org/2026/09/07/protocol-priorities
    title: "Ethereum Foundation: Current and Emerging Priorities"
    published: 2026-09-07
    accessed: 2026-12-03
    quote: The post-quantum arc (as described in “II. The Plan” above) delivers the December 2029 commitment
    id: signatures-4
  - url: https://blog.ethereum.org/en/2026/12/08/pqai-2
    title: "Ethereum Foundation: PQAI #2: Cryptographic War Mode"
    published: 2026-12-08
    accessed: 2026-12-09
    quote: The EF is in favor of targeting a release of Hegotá on Mainnet in Q1 2027.
    id: signatures-5
  - url: https://raw.githubusercontent.com/ethereum/go-ethereum/v1.17.11/p2p/rlpx/rlpx.go
    title: RLPx shared-secret derivation
    published: null
    accessed: 2026-12-10
    quote: ecies.GenerateKey(rand.Reader, crypto.S256(), nil)
    id: mainnet-transport-1
scopes:
  - id: transaction-signing
    label: Ethereum standard externally owned account signing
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
      - signatures-4
      - signatures-5
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: This covers standard externally owned accounts and validator consensus. Smart accounts can define their own authorization. Ethereum's roadmap page lists EIP-8141 frame transactions for Hegotá, targeted for Q2 2027 with the date still open. On December 8, 2026 the Ethereum Foundation said it favors a Hegotá mainnet release in Q1 2027 to give the execution layer in-protocol post-quantum security, and that paths to a post-quantum consensus layer are still being explored. Its September 2026 priorities had targeted December 2029.
        basis: primary
        since_version: null
        algorithm: ECDSA (secp256k1) and BLS
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
          - signatures-4
          - signatures-5
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: mainnet-transport
    label: Geth execution peer transport
    operation: node-transport
    plane: data
    applies_when: Mainnet Geth execution nodes connected with devp2p RLPx.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - mainnet-transport-1
    claims:
      - role: peer
        capability: key_exchange
        status: not-pq
        note: Geth uses ephemeral secp256k1 keys for RLPx shared-secret derivation. Consensus-client peering and public RPC TLS are outside this execution scope.
        basis: primary
        since_version: null
        algorithm: secp256k1 ECDH
        source_refs:
          - mainnet-transport-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Ethereum

Standard Ethereum accounts use secp256k1 ECDSA. Validators use BLS signatures.
