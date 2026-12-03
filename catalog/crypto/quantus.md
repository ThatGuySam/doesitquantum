---
schema_version: 1
id: "quantus"
name: "Quantus"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Quantus documents ML-DSA-87 as its transaction signing scheme."
last_verified: "2026-12-03"
confidence: "primary"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This field covers the ledger itself. Peer transport is outside the rating."
  sources: []
signatures:
  status: "pq-default"
  since_version: null
  algorithm: "ML-DSA-87"
  note: "The Quantus team announced mainnet in September 2026. The algorithm here is the transaction runtime scheme described in the project documentation."
  sources:
    - url: "https://docs.quantus.com/deep-dives/pqc/"
      title: "Quantus documentation: Post-Quantum Cryptography"
      published: null
      accessed: "2026-12-03"
      quote: "Every Quantus transaction is signed with ML-DSA-87"
    - url: "https://www.quantus.com/blog/weekly-update-09-16-2026/"
      title: "Quantus: mainnet announcement"
      published: "2026-09-16"
      accessed: "2026-12-03"
      quote: "Quantus mainnet is live."
---

# Quantus

Quantus documents ML-DSA-87 as its transaction signing scheme.
