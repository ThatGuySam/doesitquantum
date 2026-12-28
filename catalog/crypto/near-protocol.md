---
schema_version: 3
description: NEAR is a blockchain with a reference node implementation called nearcore.
description_source: https://github.com/near/nearcore/blob/master/CHANGELOG.md#2130
latest_known_version: 2.15.1
latest_known_version_source: https://api.github.com/repos/near/nearcore/releases/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "near-protocol"
name: "NEAR Protocol"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "NEAR supports optional ML-DSA-65 transaction signatures alongside its existing elliptic-curve schemes."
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
  requires: [api-call]
  since_version: "nearcore 2.13.0"
  algorithm: "ML-DSA-65 (optional), Ed25519 and ECDSA (secp256k1)"
  note: "NEAR supports ML-DSA-65 access keys for transactions. The August 24, 2026 roadmap targets post-quantum consensus readiness by the end of 2027."
  sources:
    - url: "https://github.com/near/nearcore/blob/master/CHANGELOG.md#2130"
      title: "nearcore 2.13.0 changelog"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA-65 post-quantum signature scheme as a third transaction-signature and access-key scheme alongside ed25519 and secp256k1."
    - url: "https://www.near.org/blog/near-quantum-safe-roadmap"
      title: "NEAR: Quantum-Safe Roadmap"
      published: "2026-08-24"
      accessed: "2026-12-03"
      quote: "The Near One team currently expects a solution to be ready in 12 months, with post-quantum consensus ready by the end of 2027."
    - url: "https://raw.githubusercontent.com/near/nearcore/2.15.1/test-loop-tests/src/tests/ml_dsa_access_key.rs"
      title: "NEAR 2.15.1 access key registration test"
      published: null
      accessed: "2026-12-28"
      quote: "AddKey for the ML-DSA-65 pubkey, signed with the account's ed25519 key."
headline_scope: transaction-signing
scope_sources:
  - url: https://github.com/near/nearcore/blob/master/CHANGELOG.md#2130
    title: nearcore 2.13.0 changelog
    published: null
    accessed: 2026-12-03
    quote: ML-DSA-65 post-quantum signature scheme as a third transaction-signature and access-key scheme alongside ed25519 and secp256k1.
    id: signatures-1
  - url: https://www.near.org/blog/near-quantum-safe-roadmap
    title: "NEAR: Quantum-Safe Roadmap"
    published: 2026-08-24
    accessed: 2026-12-03
    quote: The Near One team currently expects a solution to be ready in 12 months, with post-quantum consensus ready by the end of 2027.
    id: signatures-2
  - url: https://raw.githubusercontent.com/near/nearcore/2.15.1/chain/network/src/peer/stream.rs
    title: nearcore direct peer stream
    published: null
    accessed: 2026-12-10
    quote: let mut writer = tokio::io::BufWriter::with_capacity(WRITE_BUFFER_CAPACITY, tcp_send);
    id: mainnet-transport-1
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/near/nearcore/2.15.1/test-loop-tests/src/tests/ml_dsa_access_key.rs"
    title: "NEAR 2.15.1 access key registration test"
    published: null
    accessed: "2026-12-28"
    quote: "AddKey for the ML-DSA-65 pubkey, signed with the account's ed25519 key."
scopes:
  - id: transaction-signing
    label: NEAR optional ML-DSA transaction signing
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
        note: NEAR supports ML-DSA-65 access keys for transactions. The August 24, 2026 roadmap targets post-quantum consensus readiness by the end of 2027.
        basis: primary
        since_version: nearcore 2.13.0
        algorithm: ML-DSA-65 (optional), Ed25519 and ECDSA (secp256k1)
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: mainnet-transport
    label: NEAR direct node peering
    operation: node-transport
    plane: data
    applies_when: Direct authenticated peer framing in nearcore v2.15.1.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - mainnet-transport-1
    claims:
      - role: peer
        capability: key_exchange
        status: not-applicable
        note: Direct peer messages are framed over TCP without session key agreement. Separately configured RPC, proxies and signed peer messages have their own security properties.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - mainnet-transport-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# NEAR Protocol

NEAR supports optional ML-DSA-65 transaction signatures alongside its existing elliptic-curve schemes.
