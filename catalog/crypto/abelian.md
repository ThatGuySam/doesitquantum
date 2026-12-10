---
schema_version: 3
description: Abelian is a Layer 1 blockchain designed for private transactions.
description_source: https://www.pqabelian.io/en
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "abelian"
name: "Abelian"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Abelian documents lattice-based post-quantum transaction signatures on mainnet."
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
  algorithm: "PQRingCT and PQRingCTX"
  note: "The Abelian network dashboard reports use of post-quantum signatures since the 2022 mainnet launch."
  sources:
    - url: "https://www.pqabelian.io/en"
      title: "Abelian: network cryptography"
      published: null
      accessed: "2026-12-03"
      quote: "Abelian's post-quantum signatures are lattice-based, drawn from the pqringct and pqringctx constructions."
    - url: "https://pqabelian.io/en/dashboard"
      title: "Abelian network dashboard"
      published: null
      accessed: "2026-12-03"
      quote: "running with post-quantum signatures since mainnet launch"
headline_scope: transaction-signing
scope_sources:
  - url: https://www.pqabelian.io/en
    title: 'Abelian: network cryptography'
    published: null
    accessed: '2026-12-03'
    quote: Abelian's post-quantum signatures are lattice-based, drawn from the pqringct and pqringctx constructions.
    id: signatures-1
  - url: https://pqabelian.io/en/dashboard
    title: Abelian network dashboard
    published: null
    accessed: '2026-12-03'
    quote: running with post-quantum signatures since mainnet launch
    id: signatures-2
scopes:
  - id: transaction-signing
    label: Mainnet Abelian transaction signatures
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
        note: The Abelian network dashboard reports use of post-quantum signatures since the 2022 mainnet launch.
        basis: primary
        since_version: null
        algorithm: PQRingCT and PQRingCTX
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Abelian

Abelian documents lattice-based post-quantum transaction signatures on mainnet.
