---
schema_version: 3
description: Mochimo is a cryptocurrency network that records and verifies transactions.
description_source: https://mochimo.org/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "mochimo"
name: "Mochimo"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Mochimo documents hash-based WOTS+ signatures for transactions from genesis."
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
  algorithm: "WOTS+"
  note: "The project's transaction design uses Winternitz one-time signatures."
  sources:
    - url: "https://mochimo.org/assets/files/mochimo_wp_EN.pdf#page=17"
      title: "Mochimo whitepaper, page 17"
      published: "2026-04-09"
      accessed: "2026-12-03"
      quote: "Every Mochimo transaction is protected by a WOTS+ signature."
headline_scope: transaction-signing
scope_sources:
  - url: https://mochimo.org/assets/files/mochimo_wp_EN.pdf#page=17
    title: Mochimo whitepaper, page 17
    published: '2026-04-09'
    accessed: '2026-12-03'
    quote: Every Mochimo transaction is protected by a WOTS+ signature.
    id: signatures-1
scopes:
  - id: transaction-signing
    label: Mochimo transaction signing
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
        status: pq-default
        note: The project's transaction design uses Winternitz one-time signatures.
        basis: primary
        since_version: null
        algorithm: WOTS+
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Mochimo

Mochimo documents hash-based WOTS+ signatures for transactions from genesis.
