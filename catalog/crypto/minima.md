---
schema_version: 3
description: Minima is a blockchain network whose nodes can run on user devices.
description_source: https://github.com/minima-global/docs/blob/main/content/docs/learn/keys-signatures.mdx#digital-signature-schemes
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "minima"
name: "Minima"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Minima uses a Merkle signature scheme with hash-based Winternitz signatures."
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
  algorithm: "Winternitz one-time signatures with Merkle proofs"
  note: "The level-three keys in the project's tree of keys sign transactions. Intermediate proofs tie those keys back to the root public key."
  sources:
    - url: "https://github.com/minima-global/docs/blob/main/content/docs/learn/keys-signatures.mdx#digital-signature-schemes"
      title: "Minima documentation: Keys and Signatures"
      published: null
      accessed: "2026-12-03"
      quote: "Minima uses the Winternitz One-Time Signature Scheme (WOTSS) as its digital signature scheme"
headline_scope: transaction-signing
scope_sources:
  - url: https://github.com/minima-global/docs/blob/main/content/docs/learn/keys-signatures.mdx#digital-signature-schemes
    title: 'Minima documentation: Keys and Signatures'
    published: null
    accessed: '2026-12-03'
    quote: Minima uses the Winternitz One-Time Signature Scheme (WOTSS) as its digital signature scheme
    id: signatures-1
scopes:
  - id: transaction-signing
    label: Minima transaction signing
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
        note: The level-three keys in the project's tree of keys sign transactions. Intermediate proofs tie those keys back to the root public key.
        basis: primary
        since_version: null
        algorithm: Winternitz one-time signatures with Merkle proofs
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Minima

Minima uses a Merkle signature scheme with hash-based Winternitz signatures.
