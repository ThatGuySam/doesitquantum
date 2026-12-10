---
schema_version: 3
description: Quantus is a blockchain for accounts and transactions.
description_source: https://docs.quantus.com/deep-dives/pqc/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "quantus"
name: "Quantus"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Quantus documents ML-DSA-87 as its transaction signing scheme."
last_verified: "2026-12-09"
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
headline_scope: transaction-signing
scope_sources:
  - url: https://docs.quantus.com/deep-dives/pqc/
    title: 'Quantus documentation: Post-Quantum Cryptography'
    published: null
    accessed: '2026-12-03'
    quote: Every Quantus transaction is signed with ML-DSA-87
    id: signatures-1
  - url: https://www.quantus.com/blog/weekly-update-09-16-2026/
    title: 'Quantus: mainnet announcement'
    published: '2026-09-16'
    accessed: '2026-12-03'
    quote: Quantus mainnet is live.
    id: signatures-2
scopes:
  - id: transaction-signing
    label: Quantus mainnet transaction signing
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
        status: pq-default
        note: The Quantus team announced mainnet in September 2026. The algorithm here is the transaction runtime scheme described in the project documentation.
        basis: primary
        since_version: null
        algorithm: ML-DSA-87
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Quantus

Quantus documents ML-DSA-87 as its transaction signing scheme.
