---
schema_version: 3
description: Hedera is a public ledger that uses hashgraph consensus.
description_source: https://github.com/hiero-ledger/hiero-consensus-node
latest_known_version: v0.79.4
latest_known_version_source: https://github.com/hiero-ledger/hiero-consensus-node/releases/tag/v0.79.4
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: hedera
name: Hedera
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: ECDHE over TLS
  note: Hedera documents TLS for node-to-node and client-to-node communication and identifies ECDHE key agreement.
  since_version: null
  sources:
    - url: https://hedera.com/blog/post-quantum-cryptography-and-blockchain/
      title: post-quantum-cryptography-and-blockchain
      published: null
      accessed: 2026-12-10
      quote: TLS (ECDHE)
signatures:
  status: not-pq
  algorithm: Ed25519 and secp256k1 ECDSA
  note: Hedera documents classical signatures for the current ledger.
  since_version: null
  sources:
    - url: https://hedera.com/blog/post-quantum-cryptography-and-blockchain/
      title: post-quantum-cryptography-and-blockchain
      published: null
      accessed: 2026-12-10
      quote: including Hedera, rely on elliptic-curve signatures (ECDSA, Ed25519)
summary: Hedera documents classical signatures for the current ledger. Hedera documents TLS for node-to-node and client-to-node communication and identifies ECDHE key agreement. Draft HIP proposes an opt-in ML-DSA-44 transaction signature profile.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/hiero-ledger/hiero-consensus-node
---

Hedera documents classical signatures for the current ledger. Hedera documents TLS for node-to-node and client-to-node communication and identifies ECDHE key agreement. Draft HIP proposes an opt-in ML-DSA-44 transaction signature profile.

[Source repository](https://github.com/hiero-ledger/hiero-consensus-node) · [License](https://raw.githubusercontent.com/hiero-ledger/hiero-consensus-node/v0.79.4/LICENSE) (Apache-2.0) · [Release v0.79.4](https://github.com/hiero-ledger/hiero-consensus-node/releases/tag/v0.79.4)

## Post-quantum work

- “a Hedera-specific profile around ML-DSA-44” [HIP-0000: Ledger-Bound ML-DSA-44 Transaction Signatures](https://api.github.com/repos/hiero-ledger/hiero-improvement-proposals/pulls/1550)
