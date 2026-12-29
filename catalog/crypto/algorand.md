---
schema_version: 3
description: Algorand is a blockchain for accounts, transactions, and applications.
description_source: https://dev.algorand.co/concepts/accounts/post-quantum/
latest_known_version: v5.1.1-stable
latest_known_version_source: https://api.github.com/repos/algorand/go-algorand/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "algorand"
name: "Algorand"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Algorand supports optional native Falcon-1024 accounts and uses Falcon signatures for State Proofs."
last_verified: "2026-12-09"
confidence: "primary"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This field covers the ledger itself. Peer transport is outside the rating."
  sources: []
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "algod v5.0.0 (mainnet August 2026)"
  algorithm: "Falcon-1024 (optional accounts), Ed25519 (standard accounts)"
  note: "The v42 consensus upgrade activated native Falcon-1024 accounts alongside Ed25519 accounts. Falcon also signs State Proofs, a separate ledger attestation."
  sources:
    - url: "https://dev.algorand.co/concepts/accounts/post-quantum/"
      title: "Algorand developer documentation: Post-Quantum Accounts"
      published: null
      accessed: "2026-12-03"
      quote: "Post-quantum accounts work alongside existing Ed25519 accounts."
    - url: "https://algorand.co/blog/post-quantum-security-frequently-asked-questions"
      title: "Algorand Foundation: Post-quantum security FAQ"
      published: null
      accessed: "2026-12-03"
      quote: "Algorand uses Falcon signatures in State Proofs and supports native Falcon-1024 account signatures."
    - url: "https://github.com/algorand/go-algorand/releases/tag/v5.1.1-stable"
      title: "Algorand v5.1.1-stable release notes"
      published: null
      accessed: "2026-12-09"
      quote: "Post-quantum accounts: infrastructure for new signing schemes, including Falcon-512 and hybrid accounts."
    - url: "https://raw.githubusercontent.com/algorand/go-algorand-sdk/6d0628575ac6be96769212d05a220f968c379bf2/crypto/pqaccount_falcon.go"
      title: "Algorand Go SDK Falcon-1024 account selection"
      published: null
      accessed: "2026-12-28"
      quote: "func GenerateFalcon1024Account() Falcon1024Account {"
    - url: "https://raw.githubusercontent.com/algorand/go-algorand-sdk/6d0628575ac6be96769212d05a220f968c379bf2/transaction/transactionSigner_falcon_test.go"
      title: "Algorand Go SDK Falcon transaction signer test"
      published: null
      accessed: "2026-12-28"
      quote: "txSigner := PQAccountTransactionSigner{Signer: pqa.AsSigner()}"
headline_scope: transaction-signing
scope_sources:
  - url: https://dev.algorand.co/concepts/accounts/post-quantum/
    title: "Algorand developer documentation: Post-Quantum Accounts"
    published: null
    accessed: 2026-12-03
    quote: Post-quantum accounts work alongside existing Ed25519 accounts.
    id: signatures-1
  - url: https://algorand.co/blog/post-quantum-security-frequently-asked-questions
    title: "Algorand Foundation: Post-quantum security FAQ"
    published: null
    accessed: 2026-12-03
    quote: Algorand uses Falcon signatures in State Proofs and supports native Falcon-1024 account signatures.
    id: signatures-2
  - url: https://raw.githubusercontent.com/algorand/go-algorand/v5.1.1-stable/config/localTemplate.go
    title: go-algorand network mode options
    published: null
    accessed: 2026-12-10
    quote: EnableGossipService enables the gossip network HTTP websockets endpoint.
    id: mainnet-transport-1
  - url: https://raw.githubusercontent.com/algorand/go-algorand/v5.1.1-stable/network/wsNetwork.go
    title: go-algorand WebSocket peer scheme map
    published: null
    accessed: 2026-12-10
    quote: 'map[string]string{"http": "ws", "https": "wss"}'
    id: mainnet-transport-2
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/algorand/go-algorand-sdk/6d0628575ac6be96769212d05a220f968c379bf2/crypto/pqaccount_falcon.go"
    title: "Algorand Go SDK Falcon-1024 account selection"
    published: null
    accessed: "2026-12-28"
    quote: "func GenerateFalcon1024Account() Falcon1024Account {"
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/algorand/go-algorand-sdk/6d0628575ac6be96769212d05a220f968c379bf2/transaction/transactionSigner_falcon_test.go"
    title: "Algorand Go SDK Falcon transaction signer test"
    published: null
    accessed: "2026-12-28"
    quote: "txSigner := PQAccountTransactionSigner{Signer: pqa.AsSigner()}"
scopes:
  - id: transaction-signing
    label: Algorand opt-in Falcon account signing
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
        note: The v42 consensus upgrade activated native Falcon-1024 accounts alongside Ed25519 accounts. Falcon also signs State Proofs, a separate ledger attestation.
        basis: primary
        since_version: algod v5.0.0 (mainnet August 2026)
        algorithm: Falcon-1024 (optional accounts), Ed25519 (standard accounts)
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
          - signatures-setup-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: state-proofs
    label: Algorand State Proof verification
    operation: state-proof
    plane: data
    applies_when: The Algorand State Proof signature scheme.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - signatures-1
      - signatures-2
    claims:
      - role: local
        capability: signatures
        status: pq-default
        note: Algorand uses Falcon signatures for State Proofs.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: mainnet-transport
    label: Algorand default gossip transport
    operation: node-transport
    plane: data
    applies_when: Stock go-algorand v5.1.1-stable with default WebSocket gossip configuration.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - mainnet-transport-1
      - mainnet-transport-2
    claims:
      - role: peer
        capability: key_exchange
        status: needs-info
        note: The stock config uses WebSocket gossip. The peer URL selects ws or wss, and optional P2P and hybrid modes have distinct settings. No single negotiated mainnet group was established.
        basis: primary
        since_version: null
        algorithm: WebSocket gossip
        source_refs:
          - mainnet-transport-1
          - mainnet-transport-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Algorand

Algorand supports optional native Falcon-1024 accounts and uses Falcon signatures for State Proofs.

The v5.1.1-stable release notes describe infrastructure for Falcon-512 and hybrid accounts. The tagged consensus configuration enables native Falcon-512 transaction signing under a future configuration.
