---
schema_version: 3
description: Arc is Circle’s Ethereum-compatible layer-1 blockchain for stablecoin transactions.
description_source: https://github.com/circlefin/arc-node
latest_known_version: v0.9.0
latest_known_version_source: https://github.com/circlefin/arc-node/releases/tag/v0.9.0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: arc
name: Arc
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: unknown
  algorithm: null
  note: The effective validator and client transport key-agreement schemes were unresolved.
  since_version: null
  sources: []
signatures:
  status: pq-opt-in
  algorithm: SLH-DSA-SHA2-128s (application-layer verification); Ed25519 validator keys
  note: Arc exposes SLH-DSA verification to contracts. Native wallet transaction signing is a future milestone. The status applies to application-layer authorization chosen by a contract, while the validator key path uses Ed25519. For application-layer authorization, the contract must call Arc’s PQ Signature Verify precompile.
  since_version: null
  sources:
    - url: https://docs.arc.network/arc/concepts/post-quantum-security
      title: post-quantum-security
      published: null
      accessed: 2026-12-10
      quote: SLH-DSA-SHA2-128s signature verification is live on Arc mainnet.
    - url: https://raw.githubusercontent.com/circlefin/arc-node/v0.9.0/crates/shared/src/consensus_key.rs
      title: consensus_key.rs
      published: null
      accessed: 2026-12-10
      quote: Admission policy for Ed25519 public keys.
  requires:
    - api-call
summary: Arc exposes SLH-DSA verification to contracts. Native wallet transaction signing is a future milestone. The status applies to application-layer authorization chosen by a contract, while the validator key path uses Ed25519. The effective validator and client transport key-agreement schemes were unresolved. Mainnet contracts can use SLH-DSA verification. Native wallet signing is a future milestone.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/circlefin/arc-node
---

Arc exposes SLH-DSA verification to contracts. Native wallet transaction signing is a future milestone. The status applies to application-layer authorization chosen by a contract, while the validator key path uses Ed25519. The effective validator and client transport key-agreement schemes were unresolved. Mainnet contracts can use SLH-DSA verification. Native wallet signing is a future milestone.

[Source repository](https://github.com/circlefin/arc-node) · [License](https://raw.githubusercontent.com/circlefin/arc-node/v0.9.0/LICENSE) (Apache-2.0) · [Release v0.9.0](https://github.com/circlefin/arc-node/releases/tag/v0.9.0)

## Post-quantum work

- “Native wallet transaction signing is a future milestone” [post-quantum-security](https://docs.arc.network/arc/concepts/post-quantum-security)
