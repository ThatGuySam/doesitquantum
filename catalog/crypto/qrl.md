---
schema_version: 3
description: QRL is a blockchain that uses XMSS keys to authorize transactions.
description_source: https://docs.theqrl.org/build/fundamentals/ots-keys/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "qrl"
name: "Quantum Resistant Ledger (QRL)"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "QRL mainnet uses XMSS hash-based signatures for transactions."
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
  algorithm: "XMSS"
  note: "Transactions use stateful XMSS signatures. The QRL 2.0 roadmap describes a separate network upgrade."
  sources:
    - url: "https://docs.theqrl.org/build/fundamentals/ots-keys/"
      title: "QRL documentation: One Time Signature Keys"
      published: null
      accessed: "2026-12-03"
      quote: "OTS key indexes are used to sign transactions on-chain"
    - url: "https://www.theqrl.org/"
      title: "QRL Foundation: network overview"
      published: null
      accessed: "2026-12-03"
      quote: "A powerful blockchain platform secured by XMSS"
headline_scope: transaction-signing
scope_sources:
  - url: https://docs.theqrl.org/build/fundamentals/ots-keys/
    title: 'QRL documentation: One Time Signature Keys'
    published: null
    accessed: '2026-12-03'
    quote: OTS key indexes are used to sign transactions on-chain
    id: signatures-1
  - url: https://www.theqrl.org/
    title: 'QRL Foundation: network overview'
    published: null
    accessed: '2026-12-03'
    quote: A powerful blockchain platform secured by XMSS
    id: signatures-2
scopes:
  - id: transaction-signing
    label: QRL transaction signing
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
        note: Transactions use stateful XMSS signatures. The QRL 2.0 roadmap describes a separate network upgrade.
        basis: primary
        since_version: null
        algorithm: XMSS
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Quantum Resistant Ledger (QRL)

QRL mainnet uses XMSS hash-based signatures for transactions.
