---
schema_version: 1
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
---

# Algorand

Algorand supports optional native Falcon-1024 accounts and uses Falcon signatures for State Proofs.
