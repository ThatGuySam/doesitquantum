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
  requires: [api-call, preview]
  since_version: null
  algorithm: "SHRINCS (Simplicity contracts)"
  note: "Blockstream reported a Liquid mainnet transaction using a SHRINCS signature on March 3, 2026. A Simplicity spending contract can call shrincs_verify. Blockstream labels the example experimental. Ordinary spends and federation signing are separate."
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
    - url: "https://raw.githubusercontent.com/BlockstreamResearch/shrincs-simplicity-verifier/9d3791a2331928d6596abf922c5125ffec58aeeb/examples/shrincs/shrincs_main.simf"
      title: "Blockstream Research Simplicity verifier example"
      published: null
      accessed: "2026-12-29"
      quote: "shrincs_verify(witness::PROOF);"
    - url: "https://raw.githubusercontent.com/BlockstreamResearch/shrincs-simplicity-verifier/9d3791a2331928d6596abf922c5125ffec58aeeb/README.md"
      title: "Blockstream Research verifier maturity warning"
      published: null
      accessed: "2026-12-29"
      quote: "This project is a work in progress and is provided as-is for research, learning, and experimentation."
headline_scope: transaction-signing
scope_sources:
  - url: https://blog.blockstream.com/blockstream-research-demonstrates-quantum-resistant-transaction-signing-on-liquid-using-simplicity-smart-contracts
    title: 'Blockstream: Post-quantum signatures on Liquid'
    published: '2026-03-03'
    accessed: '2026-12-03'
    quote: The verifier implements a variant of SHRINCS, a compact hash-based post-quantum signature scheme developed by Blockstream Research specifically for blockchain use cases.
    id: signatures-1
  - url: https://blockstream.com/quantum
    title: 'Blockstream: Bitcoin and quantum computing'
    published: null
    accessed: '2026-12-03'
    quote: On March 3, 2026, we confirmed the first post-quantum-signed transaction on the Liquid Network.
    id: signatures-2
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/BlockstreamResearch/shrincs-simplicity-verifier/9d3791a2331928d6596abf922c5125ffec58aeeb/examples/shrincs/shrincs_main.simf"
    title: "Blockstream Research Simplicity verifier example"
    published: null
    accessed: "2026-12-29"
    quote: "shrincs_verify(witness::PROOF);"
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/BlockstreamResearch/shrincs-simplicity-verifier/9d3791a2331928d6596abf922c5125ffec58aeeb/README.md"
    title: "Blockstream Research verifier maturity warning"
    published: null
    accessed: "2026-12-29"
    quote: "This project is a work in progress and is provided as-is for research, learning, and experimentation."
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
        note: "Blockstream reported a Liquid mainnet transaction using a SHRINCS signature on March 3, 2026. A Simplicity spending contract can call shrincs_verify. Blockstream labels the example experimental. Ordinary spends and federation signing are separate."
        basis: primary
        since_version: null
        algorithm: SHRINCS (Simplicity contracts)
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
          - signatures-setup-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Liquid Network

Liquid supports optional SHRINCS signature verification through Simplicity spending conditions.
