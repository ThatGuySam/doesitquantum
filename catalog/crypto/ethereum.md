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
  algorithm: "ECDSA (secp256k1) and BLS"
  note: "This covers standard externally owned accounts and validator consensus. Smart accounts can define their own authorization. Ethereum's roadmap lists EIP-8141 frame transactions for Hegotá, targeted for Q2 2027 with the date still open. The Ethereum Foundation's protocol team targets December 2029 for its post-quantum work across execution, consensus and data."
  sources:
    - url: "https://ethereum.org/roadmap/security/quantum-resistance/"
      title: "Post-quantum cryptography on Ethereum"
      published: null
      accessed: "2026-12-03"
      quote: "Every standard Ethereum account (externally owned account, or EOA) uses ECDSA on the secp256k1 curve to sign transactions."
    - url: "https://pq.ethereum.org/"
      title: "Ethereum Foundation: Post-Quantum Ethereum"
      published: null
      accessed: "2026-12-03"
      quote: "For Ethereum, this primarily affects EOA keys (secp256k1/ECDSA) and validator keys (BLS)."
    - url: "https://ethereum.org/roadmap/hegota/"
      title: "Ethereum roadmap: Hegotá"
      published: null
      accessed: "2026-12-03"
      quote: "Q2 2027 · Date not yet confirmed"
    - url: "https://blog.ethereum.org/2026/09/07/protocol-priorities"
      title: "Ethereum Foundation: Current and Emerging Priorities"
      published: "2026-09-07"
      accessed: "2026-12-03"
      quote: "The post-quantum arc (as described in “II. The Plan” above) delivers the December 2029 commitment"
headline_scope: transaction-signing
scope_sources:
  - url: https://ethereum.org/roadmap/security/quantum-resistance/
    title: Post-quantum cryptography on Ethereum
    published: null
    accessed: '2026-12-03'
    quote: Every standard Ethereum account (externally owned account, or EOA) uses ECDSA on the secp256k1 curve to sign transactions.
    id: signatures-1
  - url: https://pq.ethereum.org/
    title: 'Ethereum Foundation: Post-Quantum Ethereum'
    published: null
    accessed: '2026-12-03'
    quote: For Ethereum, this primarily affects EOA keys (secp256k1/ECDSA) and validator keys (BLS).
    id: signatures-2
  - url: https://ethereum.org/roadmap/hegota/
    title: 'Ethereum roadmap: Hegotá'
    published: null
    accessed: '2026-12-03'
    quote: Q2 2027 · Date not yet confirmed
    id: signatures-3
  - url: https://blog.ethereum.org/2026/09/07/protocol-priorities
    title: 'Ethereum Foundation: Current and Emerging Priorities'
    published: '2026-09-07'
    accessed: '2026-12-03'
    quote: The post-quantum arc (as described in “II. The Plan” above) delivers the December 2029 commitment
    id: signatures-4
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
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: This covers standard externally owned accounts and validator consensus. Smart accounts can define their own authorization. Ethereum's roadmap
          lists EIP-8141 frame transactions for Hegotá, targeted for Q2 2027 with the date still open. The Ethereum Foundation's protocol team targets December
          2029 for its post-quantum work across execution, consensus and data.
        basis: primary
        since_version: null
        algorithm: ECDSA (secp256k1) and BLS
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
          - signatures-4
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Ethereum

Standard Ethereum accounts use secp256k1 ECDSA. Validators use BLS signatures.
