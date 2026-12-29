---
schema_version: 3
description: Nervos CKB is a blockchain that records cells and runs verification scripts.
description_source: https://docs.nervos.org/docs/ckb-features/native-quantum-resistance
latest_known_version: v0.210.0
latest_known_version_source: https://api.github.com/repos/nervosnetwork/ckb/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "nervos-ckb"
name: "Nervos CKB"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Nervos CKB documents an opt-in SPHINCS+ lock script for mainnet spending."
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
  requires: [setting]
  since_version: null
  algorithm: "SPHINCS+ (optional lock script)"
  note: "The project lists the SPHINCS+ spending path as live on mainnet. The spending condition is selected by the lock script for each cell."
  sources:
    - url: "https://docs.nervos.org/docs/ckb-features/native-quantum-resistance"
      title: "Nervos CKB: Native Quantum Resistance"
      published: null
      accessed: "2026-12-03"
      quote: "In 2025, the CKB team started deploying the SPHINCS+ Lock Script on the CKB mainnet."
    - url: "https://raw.githubusercontent.com/nervosnetwork/docs.nervos.org/91c4b429f439a83ab98181d8013b5da8989bc0e6/website/docs/ckb-features/quantum-resistance.md"
      title: "Nervos CKB SPHINCS+ lock script selection"
      published: null
      accessed: "2026-12-28"
      quote: "Users create new addresses reference the new Script's `code_hash`."
headline_scope: transaction-signing
scope_sources:
  - url: https://docs.nervos.org/docs/ckb-features/native-quantum-resistance
    title: 'Nervos CKB: Native Quantum Resistance'
    published: null
    accessed: '2026-12-03'
    quote: In 2025, the CKB team started deploying the SPHINCS+ Lock Script on the CKB mainnet.
    id: signatures-1
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/nervosnetwork/docs.nervos.org/91c4b429f439a83ab98181d8013b5da8989bc0e6/website/docs/ckb-features/quantum-resistance.md"
    title: "Nervos CKB SPHINCS+ lock script selection"
    published: null
    accessed: "2026-12-28"
    quote: "Users create new addresses reference the new Script's `code_hash`."
scopes:
  - id: transaction-signing
    label: Nervos CKB SPHINCS+ lock-script verification
    operation: transaction-signing
    plane: data
    applies_when: The documented transaction authorization or verification operation named in this scope. Node transport and other signature paths are separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: The project lists the SPHINCS+ spending path as live on mainnet. The spending condition is selected by the lock script for each cell.
        basis: primary
        since_version: null
        algorithm: SPHINCS+ (optional lock script)
        source_refs:
          - signatures-1
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Nervos CKB

Nervos CKB documents an opt-in SPHINCS+ lock script for mainnet spending.
