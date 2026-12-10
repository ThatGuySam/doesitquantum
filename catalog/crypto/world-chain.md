---
schema_version: 3
description: World Chain is an Ethereum layer-2 blockchain built on the OP Stack.
description_source: https://github.com/worldcoin/world-chain
latest_known_version: v2.8.3
latest_known_version_source: https://github.com/worldcoin/world-chain/releases/tag/v2.8.3
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: world-chain
name: World Chain
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: unknown
  algorithm: null
  note: The inspected node uses a Reth-derived stack. The effective key-agreement schemes across supported networking modes were unresolved.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/worldcoin/world-chain/v2.8.3/README.md
      title: README.md
      published: null
      accessed: 2026-12-10
      quote: powered by [reth]
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: Standard EVM accounts on this OP Stack network use Ethereum signatures. Account-specific verification can differ.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/worldcoin/world-chain/v2.8.3/README.md
      title: README.md
      published: null
      accessed: 2026-12-10
      quote: World Chain is built on the [OP Stack]
    - url: https://raw.githubusercontent.com/ethereum/go-ethereum/v1.17.11/core/types/transaction_signing.go
      title: transaction_signing.go
      published: null
      accessed: 2026-12-10
      quote: using secp256k1
summary: Standard EVM accounts on this OP Stack network use Ethereum signatures. Account-specific verification can differ. The inspected node uses a Reth-derived stack. The effective key-agreement schemes across supported networking modes were unresolved. The upstream OP Stack has a post-quantum roadmap. World Chain’s adoption schedule was unresolved.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/worldcoin/world-chain
---

Standard EVM accounts on this OP Stack network use Ethereum signatures. Account-specific verification can differ. The inspected node uses a Reth-derived stack. The effective key-agreement schemes across supported networking modes were unresolved. The upstream OP Stack has a post-quantum roadmap. World Chain’s adoption schedule was unresolved.

[Source repository](https://github.com/worldcoin/world-chain) · [License](https://raw.githubusercontent.com/worldcoin/world-chain/v2.8.3/LICENSE) (MIT) · [Release v2.8.3](https://github.com/worldcoin/world-chain/releases/tag/v2.8.3)

## Post-quantum work

- “OP Stack chains will inherit a common roadmap” [a-post-quantum-roadmap-for-the-superchain](https://optimism.io/blog/a-post-quantum-roadmap-for-the-superchain)
