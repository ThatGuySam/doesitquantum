---
schema_version: 3
description: Liquid is a Bitcoin sidechain for moving assets and executing transactions.
description_source: https://blog.blockstream.com/blockstream-research-demonstrates-quantum-resistant-transaction-signing-on-liquid-using-simplicity-smart-contracts
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "liquid-network"
name: "Liquid Network"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Liquid supports optional SHRINCS signature verification through Simplicity spending conditions."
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
  algorithm: "SHRINCS (Simplicity contracts)"
  note: "Blockstream reported a post-quantum-signed Liquid mainnet transaction on March 3, 2026. The signature check belongs to the chosen spending contract. Federation signing and ordinary spend paths have a separate scope."
  sources:
    - url: "https://blog.blockstream.com/blockstream-research-demonstrates-quantum-resistant-transaction-signing-on-liquid-using-simplicity-smart-contracts"
      title: "Blockstream: Post-quantum signatures on Liquid"
      published: "2026-03-03"
      accessed: "2026-12-03"
      quote: "The verifier implements a variant of SHRINCS, a compact hash-based post-quantum signature scheme developed by Blockstream Research specifically for blockchain use cases."
    - url: "https://blockstream.com/quantum"
      title: "Blockstream: Bitcoin and quantum computing"
      published: null
      accessed: "2026-12-03"
      quote: "On March 3, 2026, we confirmed the first post-quantum-signed transaction on the Liquid Network."
headline_scope: transaction-signing
scope_sources:
  - url: https://blog.blockstream.com/blockstream-research-demonstrates-quantum-resistant-transaction-signing-on-liquid-using-simplicity-smart-contracts
    title: 'Blockstream: Post-quantum signatures on Liquid'
    published: '2026-03-03'
    accessed: '2026-12-03'
    quote: The verifier implements a variant of SHRINCS, a compact hash-based post-quantum signature scheme developed by Blockstream Research specifically
      for blockchain use cases.
    id: signatures-1
  - url: https://blockstream.com/quantum
    title: 'Blockstream: Bitcoin and quantum computing'
    published: null
    accessed: '2026-12-03'
    quote: On March 3, 2026, we confirmed the first post-quantum-signed transaction on the Liquid Network.
    id: signatures-2
scopes:
  - id: transaction-signing
    label: Liquid Simplicity spending verification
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
        note: Blockstream reported a post-quantum-signed Liquid mainnet transaction on March 3, 2026. The signature check belongs to the chosen spending
          contract. Federation signing and ordinary spend paths have a separate scope.
        basis: primary
        since_version: null
        algorithm: SHRINCS (Simplicity contracts)
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Liquid Network

Liquid supports optional SHRINCS signature verification through Simplicity spending conditions.
