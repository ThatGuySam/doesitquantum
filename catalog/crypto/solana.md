---
schema_version: 1
id: "solana"
name: "Solana"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Solana uses Ed25519 for ordinary transactions. The optional Winternitz vault adds a separate signature check for vault spends."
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
  since_version: null
  algorithm: "Winternitz one-time signatures (vault), Ed25519 (native)"
  note: "Blueshift reports that its optional Winternitz vault runs on mainnet as a program. Its withdrawal authorization is separate from the native Ed25519 transaction signature. On December 3, 2026 the Solana Foundation targeted Q1 2027 for a native recovery-key program and the end of 2027 for Quantumglow consensus activation."
  sources:
    - url: "https://solana.com/developers/docs/core/transactions/transaction-structure#signatures"
      title: "Solana transaction structure"
      published: null
      accessed: "2026-12-03"
      quote: "is a 64-byte Ed25519 signature of the serialized"
    - url: "https://blueshift.gg/research/quantum-proofing-solana"
      title: "Blueshift: Quantum-Proofing Solana"
      published: "2026-04-27"
      accessed: "2026-12-03"
      quote: "The vault operates as a standard Solana program. No SIMDs, no validator upgrades, no governance votes. It works today, on mainnet"
    - url: "https://solana.com/news/solana-is-going-post-quantum"
      title: "Solana Foundation's post-quantum roadmap"
      published: "2026-12-03"
      accessed: "2026-12-03"
      quote: "Quantumglow is planned to be live by the end of 2027."
---

# Solana

Solana uses Ed25519 for ordinary transactions. The optional Winternitz vault adds a separate signature check for vault spends.
