---
schema_version: 3
description: Stellar is a blockchain for payments and smart contracts.
description_source: https://stellar.org/blog/developers/introducing-bell-protocol-30-on-stellar
latest_known_version: v30.0.0
latest_known_version_source: https://api.github.com/repos/stellar/stellar-core/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "stellar"
name: "Stellar"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Stellar Protocol 30 supports ML-DSA verification for optional contract accounts. Ordinary network transaction signatures remain Ed25519."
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
  since_version: "Protocol 30"
  algorithm: "ML-DSA-44 and ML-DSA-65 (contract authorization), Ed25519 (native transactions)"
  note: "Under CAP-0087 a contract account can require an ML-DSA signature. The public Horizon API reported Protocol 30 on mainnet on December 3, 2026. The Stellar Development Foundation's plan targets a native signer type for classic accounts in 2027."
  sources:
    - url: "https://stellar.org/blog/developers/introducing-bell-protocol-30-on-stellar"
      title: "Stellar Development Foundation: Bell, Protocol 30"
      published: null
      accessed: "2026-12-03"
      quote: "A custom account contract can now require a quantum-safe signature to spend"
    - url: "https://stellar.org/protocol-upgrades"
      title: "Stellar: Protocol Upgrades"
      published: null
      accessed: "2026-12-03"
      quote: "Network transaction signatures stay Ed25519 for now."
    - url: "https://stellar.org/blog/foundation-news/introducing-the-quantum-preparedness-plan"
      title: "Stellar Development Foundation: Quantum Preparedness Plan"
      published: null
      accessed: "2026-12-03"
      quote: "Add post-quantum signature verification to Soroban as native host functions, supporting ML-DSA-44 and ML-DSA-65"
    - url: "https://raw.githubusercontent.com/stellar/stellar-docs/fd6567e438e59476b2ee4482d4807dc5377bbdd8/docs/build/smart-contracts/example-contracts/ml-dsa-account.mdx"
      title: "Stellar Protocol 30 custom account example"
      published: null
      accessed: "2026-12-28"
      quote: ".ml_dsa_65_verify(&public_key, &signature_payload.into(), &signature, &context);"
headline_scope: transaction-signing
scope_sources:
  - url: https://stellar.org/blog/developers/introducing-bell-protocol-30-on-stellar
    title: "Stellar Development Foundation: Bell, Protocol 30"
    published: null
    accessed: 2026-12-03
    quote: A custom account contract can now require a quantum-safe signature to spend
    id: signatures-1
  - url: https://stellar.org/protocol-upgrades
    title: "Stellar: Protocol Upgrades"
    published: null
    accessed: 2026-12-03
    quote: Network transaction signatures stay Ed25519 for now.
    id: signatures-2
  - url: https://stellar.org/blog/foundation-news/introducing-the-quantum-preparedness-plan
    title: "Stellar Development Foundation: Quantum Preparedness Plan"
    published: null
    accessed: 2026-12-03
    quote: Add post-quantum signature verification to Soroban as native host functions, supporting ML-DSA-44 and ML-DSA-65
    id: signatures-3
  - url: https://raw.githubusercontent.com/stellar/stellar-core/v30.0.0/src/overlay/PeerAuth.cpp
    title: Stellar Core overlay peer authentication
    published: null
    accessed: 2026-12-10
    quote: curve25519DeriveSharedKey(mECDHSecretKey, mECDHPublicKey, remotePublic
    id: mainnet-transport-1
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/stellar/stellar-docs/fd6567e438e59476b2ee4482d4807dc5377bbdd8/docs/build/smart-contracts/example-contracts/ml-dsa-account.mdx"
    title: "Stellar Protocol 30 custom account example"
    published: null
    accessed: "2026-12-28"
    quote: ".ml_dsa_65_verify(&public_key, &signature_payload.into(), &signature, &context);"
scopes:
  - id: transaction-signing
    label: Stellar Soroban contract account verification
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
        status: pq-opt-in
        note: Under CAP-0087 a contract account can require an ML-DSA signature. The public Horizon API reported Protocol 30 on mainnet on December 3, 2026. The Stellar Development Foundation's plan targets a native signer type for classic accounts in 2027.
        basis: primary
        since_version: Protocol 30
        algorithm: ML-DSA-44 and ML-DSA-65 (contract authorization), Ed25519 (native transactions)
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: ordinary-transactions
    label: Ordinary Stellar network transactions
    operation: transaction-signing
    plane: data
    applies_when: Ordinary Stellar network transaction signatures.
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
        note: The documented network transaction signature scheme remains Ed25519.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: mainnet-transport
    label: Stellar Core overlay peer authentication
    operation: node-transport
    plane: data
    applies_when: Stellar Core mainnet overlay peer session MAC key setup.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - mainnet-transport-1
    claims:
      - role: peer
        capability: key_exchange
        status: not-pq
        note: Stellar Core derives per-direction overlay MAC keys from a Curve25519 shared secret. Public Horizon RPC TLS is a separate path.
        basis: primary
        since_version: null
        algorithm: Curve25519 ECDH
        source_refs:
          - mainnet-transport-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Stellar

Stellar Protocol 30 supports ML-DSA verification for optional contract accounts. Ordinary network transaction signatures remain Ed25519.
