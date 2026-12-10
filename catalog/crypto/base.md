---
schema_version: 3
description: Base is an Ethereum layer-2 blockchain.
description_source: https://github.com/base/base
latest_known_version: v1.7.0
latest_known_version_source: https://github.com/base/base/releases/tag/v1.7.0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: base
name: Base
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: secp256k1 ECDH on the RLPx execution leg
  note: Base documents RLPx execution peering, which uses ephemeral secp256k1 ECDH. Consensus peers and public RPC TLS are separate.
  since_version: null
  sources:
    - url: https://docs.base.org/base-chain/node-operators/run-a-base-node
      title: Base node operator guide
      published: null
      accessed: 2026-12-10
      quote: P2P Discovery (discv4) & RLPx
    - url: https://raw.githubusercontent.com/ethereum/go-ethereum/v1.17.11/p2p/rlpx/rlpx.go
      title: RLPx shared-secret derivation
      published: null
      accessed: 2026-12-10
      quote: ecies.GenerateKey(rand.Reader, crypto.S256(), nil)
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: Standard EVM transaction signing. Smart-account policies and validator operations have separate coverage.
  since_version: null
  sources:
    - url: https://docs.base.org/base-chain/specs/upgrades/azul/overview
      title: overview
      published: null
      accessed: 2026-12-10
      quote: Azul is Base’s first independent network upgrade.
    - url: https://raw.githubusercontent.com/ethereum/go-ethereum/v1.17.11/core/types/transaction_signing.go
      title: transaction_signing.go
      published: null
      accessed: 2026-12-10
      quote: using secp256k1
summary: Standard EVM transaction signing. Smart-account policies and validator operations have separate coverage. Base documents RLPx execution peering, which uses ephemeral secp256k1 ECDH. Consensus peers and public RPC TLS are separate. Base targets Q1 2027 for post-quantum account support and the first half of 2027 for wider protocol upgrades.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/base/base
---

Standard EVM transaction signing. Smart-account policies and validator operations have separate coverage. Base documents RLPx execution peering, which uses ephemeral secp256k1 ECDH. Consensus peers and public RPC TLS are separate. Base targets Q1 2027 for post-quantum account support and the first half of 2027 for wider protocol upgrades.

[Source repository](https://github.com/base/base) · [License](https://raw.githubusercontent.com/base/base/v1.7.0/LICENSE) (MIT) · [Release v1.7.0](https://github.com/base/base/releases/tag/v1.7.0)

## Post-quantum work

- “targeting Q1 2027 to enable post-quantum signature support and account migration on Base” [post-quantum-roadmap](https://www.base.org/blog/post-quantum-roadmap)
