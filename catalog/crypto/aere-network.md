---
schema_version: 3
description: Aere Network is a blockchain that runs smart contracts.
description_source: https://app.aere.network/press-release-post-quantum.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "aere-network"
name: "Aere Network"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Aere reports optional post-quantum spending checks through mainnet signature verification precompiles."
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
  since_version: "block 9,189,161"
  algorithm: "Falcon-512, Falcon-1024, ML-DSA-44 and SLH-DSA-128s (opt-in)"
  note: "Aere reports that its signature verification precompiles activated on July 12, 2026. An account or contract can require one of those signatures for a spend. Aere separately reports Falcon-512 seals on proposer headers."
  sources:
    - url: "https://app.aere.network/press-release-post-quantum.html"
      title: "Aere: mainnet signature verification release"
      published: "2026-07-18"
      accessed: "2026-12-03"
      quote: "an account or smart contract on Aere can require a quantum-resistant signature before it moves value"
    - url: "https://app.aere.network/press-release-post-quantum.html"
      title: "Aere mainnet signature release and consensus update"
      published: null
      accessed: "2026-12-09"
      quote: "headers carry the Falcon-512 seal of their proposer"
headline_scope: transaction-signing
scope_sources:
  - url: https://app.aere.network/press-release-post-quantum.html
    title: 'Aere: mainnet signature verification release'
    published: '2026-07-18'
    accessed: '2026-12-03'
    quote: an account or smart contract on Aere can require a quantum-resistant signature before it moves value
    id: signatures-1
scopes:
  - id: transaction-signing
    label: Opt-in Aere spending signatures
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
        note: Aere reports that its signature verification precompiles activated on July 12, 2026. An account or contract can require one of those signatures
          for a spend. Aere separately reports Falcon-512 seals on proposer headers.
        basis: primary
        since_version: block 9,189,161
        algorithm: Falcon-512, Falcon-1024, ML-DSA-44 and SLH-DSA-128s (opt-in)
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Aere Network

Aere reports optional post-quantum spending checks through mainnet signature verification precompiles.

Aere separately reports that proposer headers carry Falcon-512 seals. The spending signature assessment covers account and contract checks.
