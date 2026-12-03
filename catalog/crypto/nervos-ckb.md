---
schema_version: 1
id: "nervos-ckb"
name: "Nervos CKB"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Nervos CKB documents an opt-in SPHINCS+ lock script for mainnet spending."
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
  algorithm: "SPHINCS+ (optional lock script)"
  note: "The project lists the SPHINCS+ spending path as live on mainnet. The spending condition is selected by the lock script for each cell."
  sources:
    - url: "https://docs.nervos.org/docs/ckb-features/native-quantum-resistance"
      title: "Nervos CKB: Native Quantum Resistance"
      published: null
      accessed: "2026-12-03"
      quote: "In 2025, the CKB team started deploying the SPHINCS+ Lock Script on the CKB mainnet."
---

# Nervos CKB

Nervos CKB documents an opt-in SPHINCS+ lock script for mainnet spending.
