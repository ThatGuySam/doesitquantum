---
schema_version: 3
description: Cellframe is a blockchain network for distributed services.
description_source: https://wiki.cellframe.net/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "cellframe"
name: "Cellframe"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Cellframe documents CRYSTALS-Dilithium as its default digital signature scheme."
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
  algorithm: "CRYSTALS-Dilithium"
  note: "Cellframe's whitepaper names the pre-standardization scheme as its default. Its FAQ also documents an implementation of Falcon. This row covers the network's documented signing default."
  sources:
    - url: "https://cellframe.net/white-paper/"
      title: "Cellframe whitepaper: Encryption with PQ algorithms"
      published: null
      accessed: "2026-12-03"
      quote: "By default we use the CRYSTALS-Dilithium digital signature."
    - url: "https://cellframe.net/faq/"
      title: "Cellframe FAQ: quantum resistance"
      published: null
      accessed: "2026-12-03"
      quote: "Cellframe has already implemented two algorithms selected by NIST - CRYSTALS-Dilithium and Falcon."
headline_scope: transaction-signing
scope_sources:
  - url: https://cellframe.net/white-paper/
    title: 'Cellframe whitepaper: Encryption with PQ algorithms'
    published: null
    accessed: '2026-12-03'
    quote: By default we use the CRYSTALS-Dilithium digital signature.
    id: signatures-1
  - url: https://cellframe.net/faq/
    title: 'Cellframe FAQ: quantum resistance'
    published: null
    accessed: '2026-12-03'
    quote: Cellframe has already implemented two algorithms selected by NIST - CRYSTALS-Dilithium and Falcon.
    id: signatures-2
scopes:
  - id: transaction-signing
    label: Cellframe default digital signing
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
        note: Cellframe's whitepaper names the pre-standardization scheme as its default. Its FAQ also documents an implementation of Falcon. This row covers
          the network's documented signing default.
        basis: primary
        since_version: null
        algorithm: CRYSTALS-Dilithium
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Cellframe

Cellframe documents CRYSTALS-Dilithium as its default digital signature scheme.
