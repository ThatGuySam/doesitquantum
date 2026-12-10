---
schema_version: 3
description: TRON is a blockchain whose users authorize transactions with digital signatures.
description_source: https://developers.tron.network/docs/transaction-signature-validation
latest_known_version: GreatVoyage-v4.8.2.4
latest_known_version_source: https://api.github.com/repos/tronprotocol/java-tron/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "tron"
name: "TRON"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "TRON authorizes transactions with secp256k1 ECDSA."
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
  note: TRON's documentation describes the same signature scheme for ordinary single-signature and weighted multisignature accounts. On December 8, 2026 java-tron merged FN-DSA-512 and ML-DSA-44 transaction signature support into its release_post_quantum branch, ported from the Nile testnet. Both schemes default to disabled and need later witness proposals to activate, so mainnet rules are unchanged.
  sources:
    - url: https://developers.tron.network/docs/transaction-signature-validation
      title: "TRON: Signature validation"
      published: null
      accessed: 2026-12-03
      quote: TRON uses ECDSA over the secp256k1 curve
    - url: https://github.com/tronprotocol/java-tron/pull/7149
      title: "java-tron pull request 7149: add post-quantum signature support"
      published: 2026-12-07
      accessed: 2026-12-09
      quote: Both schemes default to disabled.
headline_scope: transaction-signing
scope_sources:
  - url: https://developers.tron.network/docs/transaction-signature-validation
    title: "TRON: Signature validation"
    published: null
    accessed: 2026-12-03
    quote: TRON uses ECDSA over the secp256k1 curve
    id: signatures-1
  - url: https://github.com/tronprotocol/java-tron/pull/7149
    title: "java-tron pull request 7149: add post-quantum signature support"
    published: 2026-12-07
    accessed: 2026-12-09
    quote: Both schemes default to disabled.
    id: signatures-2
  - url: https://raw.githubusercontent.com/tronprotocol/java-tron/GreatVoyage-v4.8.2.4/common/build.gradle
    title: java-tron peer library dependency
    published: null
    accessed: 2026-12-10
    quote: "name: 'libp2p', version: '2.2.9'"
    id: mainnet-transport-1
  - url: https://raw.githubusercontent.com/tronprotocol/libp2p/v2.2.9/src/main/java/org/tron/p2p/connection/Channel.java
    title: TRON libp2p direct peer pipeline
    published: null
    accessed: 2026-12-10
    quote: new ProtobufVarint32LengthFieldPrepender()
    id: mainnet-transport-2
scopes:
  - id: transaction-signing
    label: TRON transaction authorization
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
        status: not-pq
        note: TRON's documentation describes the same signature scheme for ordinary single-signature and weighted multisignature accounts. On December 8, 2026 java-tron merged FN-DSA-512 and ML-DSA-44 transaction signature support into its release_post_quantum branch, ported from the Nile testnet. Both schemes default to disabled and need later witness proposals to activate, so mainnet rules are unchanged.
        basis: primary
        since_version: null
        algorithm: ECDSA (secp256k1)
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: mainnet-transport
    label: java-tron node peer transport
    operation: node-transport
    plane: data
    applies_when: Mainnet java-tron using its configured TRON libp2p dependency.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - mainnet-transport-1
      - mainnet-transport-2
    claims:
      - role: peer
        capability: key_exchange
        status: not-applicable
        note: java-tron GreatVoyage-v4.8.2.4 uses TRON libp2p 2.2.9, whose ordinary direct peer pipeline frames protobuf over TCP without session key agreement. Public HTTPS and proxy transport have separate settings.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - mainnet-transport-1
          - mainnet-transport-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# TRON

TRON authorizes transactions with secp256k1 ECDSA.
