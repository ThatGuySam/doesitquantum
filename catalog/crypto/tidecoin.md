---
schema_version: 3
description: Tidecoin is a cryptocurrency network whose transactions use Falcon signatures.
description_source: https://tidecoin.org/technology/falcon
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "tidecoin"
name: "Tidecoin"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Tidecoin uses Falcon-512 transaction signatures from genesis."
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
  algorithm: "Falcon-512"
  note: "Tidecoin dates genesis to December 27, 2020. Its technology page lists Falcon-1024 and three ML-DSA parameter sets as implemented and tested, with mainnet activation pending."
  sources:
    - url: "https://tidecoin.org/technology/falcon"
      title: "Tidecoin: FALCON-512"
      published: null
      accessed: "2026-12-03"
      quote: "Tidecoin has used FALCON-512 as its only signature scheme since genesis block (December 27, 2020)"
    - url: "https://tidecoin.org/technology"
      title: "Tidecoin: Technology"
      published: null
      accessed: "2026-12-03"
      quote: "Tidecoin has four additional signature schemes from NIST's PQC process (Falcon-1024, ML-DSA-44/65/87) already implemented and tested."
headline_scope: transaction-signing
scope_sources:
  - url: https://tidecoin.org/technology/falcon
    title: 'Tidecoin: FALCON-512'
    published: null
    accessed: '2026-12-03'
    quote: Tidecoin has used FALCON-512 as its only signature scheme since genesis block (December 27, 2020)
    id: signatures-1
  - url: https://tidecoin.org/technology
    title: 'Tidecoin: Technology'
    published: null
    accessed: '2026-12-03'
    quote: Tidecoin has four additional signature schemes from NIST's PQC process (Falcon-1024, ML-DSA-44/65/87) already implemented and tested.
    id: signatures-2
scopes:
  - id: transaction-signing
    label: Tidecoin transaction signing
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
        note: Tidecoin dates genesis to December 27, 2020. Its technology page lists Falcon-1024 and three ML-DSA parameter sets as implemented and tested,
          with mainnet activation pending.
        basis: primary
        since_version: null
        algorithm: Falcon-512
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Tidecoin

Tidecoin uses Falcon-512 transaction signatures from genesis.
