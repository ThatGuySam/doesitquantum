---
schema_version: 2
id: "algorand"
name: "Algorand"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Algorand supports optional native Falcon-1024 accounts and uses Falcon signatures for State Proofs."
last_verified: "2026-12-03"
confidence: "primary"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This field covers the ledger itself. Peer transport is outside the rating."
  sources: []
signatures:
  status: "pq-opt-in"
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
headline_scope: transaction-signing
scope_sources:
  - url: https://dev.algorand.co/concepts/accounts/post-quantum/
    title: 'Algorand developer documentation: Post-Quantum Accounts'
    published: null
    accessed: '2026-12-03'
    quote: Post-quantum accounts work alongside existing Ed25519 accounts.
    id: signatures-1
  - url: https://algorand.co/blog/post-quantum-security-frequently-asked-questions
    title: 'Algorand Foundation: Post-quantum security FAQ'
    published: null
    accessed: '2026-12-03'
    quote: Algorand uses Falcon signatures in State Proofs and supports native Falcon-1024 account signatures.
    id: signatures-2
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
        note: The v42 consensus upgrade activated native Falcon-1024 accounts alongside Ed25519 accounts. Falcon also signs State Proofs, a separate ledger
          attestation.
        basis: primary
        since_version: algod v5.0.0 (mainnet August 2026)
        algorithm: Falcon-1024 (optional accounts), Ed25519 (standard accounts)
        source_refs:
          - signatures-1
          - signatures-2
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
---

# Algorand

Algorand supports optional native Falcon-1024 accounts and uses Falcon signatures for State Proofs.
