---
schema_version: 3
description: BNB Smart Chain is a blockchain that runs applications and smart contracts.
description_source: https://www.bnbchain.org/en/blog/bsc-post-quantum-cryptography-migration-report
latest_known_version: v1.8.2-hotfix
latest_known_version_source: https://github.com/bnb-chain/bsc/releases/tag/v1.8.2-hotfix
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "bnb-smart-chain"
name: "BNB Smart Chain"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "BNB Smart Chain uses secp256k1 ECDSA for ordinary transactions."
last_verified: "2026-12-09"
confidence: "primary"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This field covers the ledger itself. Peer transport is outside the rating."
  sources: []
signatures:
  status: not-pq
  since_version: null
  algorithm: ECDSA (secp256k1)
  note: BNB Chain's May 2026 migration report evaluates ML-DSA-44 transaction signatures and post-quantum vote aggregation on a modified client. The evaluation has a separate scope from deployed BSC transaction rules. Draft BEP-736, created November 13, 2026, proposes ML-DSA-44 and SLH-DSA-SHA2-128s verification precompiles so smart accounts can opt in. It is not activated.
  sources:
    - url: https://raw.githubusercontent.com/bnb-chain/bsc/master/crypto/signature_cgo.go
      title: BNB Smart Chain signing implementation
      published: null
      accessed: 2026-12-03
      quote: Sign calculates an ECDSA signature.
    - url: https://www.bnbchain.org/en/blog/bsc-post-quantum-cryptography-migration-report
      title: "BNB Chain: BSC Post-Quantum Cryptography Migration Report"
      published: 2026-05-14
      accessed: 2026-12-03
      quote: ECDSA (secp256k1)
    - url: https://github.com/bnb-chain/BEPs/blob/master/BEPs/BEP-736.md
      title: "BEP-736: Post-Quantum Signature Verification Precompiles"
      published: 2026-11-13
      accessed: 2026-12-09
      quote: This BEP introduces two precompiled contracts allowing BSC smart contracts to verify ML-DSA-44 and SLH-DSA-SHA2-128s signatures.
headline_scope: transaction-signing
scope_sources:
  - url: https://raw.githubusercontent.com/bnb-chain/bsc/master/crypto/signature_cgo.go
    title: BNB Smart Chain signing implementation
    published: null
    accessed: 2026-12-03
    quote: Sign calculates an ECDSA signature.
    id: signatures-1
  - url: https://www.bnbchain.org/en/blog/bsc-post-quantum-cryptography-migration-report
    title: "BNB Chain: BSC Post-Quantum Cryptography Migration Report"
    published: 2026-05-14
    accessed: 2026-12-03
    quote: ECDSA (secp256k1)
    id: signatures-2
  - url: https://github.com/bnb-chain/BEPs/blob/master/BEPs/BEP-736.md
    title: "BEP-736: Post-Quantum Signature Verification Precompiles"
    published: 2026-11-13
    accessed: 2026-12-09
    quote: This BEP introduces two precompiled contracts allowing BSC smart contracts to verify ML-DSA-44 and SLH-DSA-SHA2-128s signatures.
    id: signatures-3
  - url: https://raw.githubusercontent.com/bnb-chain/bsc/v1.8.2-hotfix/p2p/rlpx/rlpx.go
    title: RLPx shared-secret derivation
    published: null
    accessed: 2026-12-10
    quote: ecies.GenerateKey(rand.Reader, crypto.S256(), nil)
    id: mainnet-transport-1
scopes:
  - id: transaction-signing
    label: BNB Smart Chain transaction signing
    operation: transaction-signing
    plane: data
    applies_when: The documented transaction authorization or verification operation named in this scope. Node transport and other signature paths are separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - signatures-1
      - signatures-2
      - signatures-3
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: BNB Chain's May 2026 migration report evaluates ML-DSA-44 transaction signatures and post-quantum vote aggregation on a modified client. The evaluation has a separate scope from deployed BSC transaction rules. Draft BEP-736, created November 13, 2026, proposes ML-DSA-44 and SLH-DSA-SHA2-128s verification precompiles so smart accounts can opt in. It is not activated.
        basis: primary
        since_version: null
        algorithm: ECDSA (secp256k1)
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: mainnet-transport
    label: BSC execution peer transport
    operation: node-transport
    plane: data
    applies_when: Mainnet BSC node peers using RLPx.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - mainnet-transport-1
    claims:
      - role: peer
        capability: key_exchange
        status: not-pq
        note: The BSC client derives the RLPx session secret with ephemeral secp256k1 keys. Public RPC TLS is a separate leg.
        basis: primary
        since_version: null
        algorithm: secp256k1 ECDH
        source_refs:
          - mainnet-transport-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# BNB Smart Chain

BNB Smart Chain uses secp256k1 ECDSA for ordinary transactions.
