---
schema_version: 3
description: Hyperliquid is a layer-1 blockchain with HyperCore and HyperEVM execution.
description_source: https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/hyperevm
latest_known_version: null
latest_known_version_source: https://raw.githubusercontent.com/hyperliquid-dex/node/main/README.md
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: This mainnet uses public-key signatures for transaction authorization.
aliases: []
id: hyperliquid
name: Hyperliquid
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: needs-info
  algorithm: null
  note: The node guide documents the operator binary and peer connectivity. The peer session key agreement remains unresolved.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/hyperliquid-dex/node/main/README.md
      title: Hyperliquid node operator guide
      published: null
      accessed: 2026-12-10
      quote: hl-visor
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: Hyperliquid identifies secp256k1 ECDSA for user and validator signatures on the production L1.
  since_version: null
  sources:
    - url: https://x.com/HyperliquidX/status/2128757622732197970
      title: Hyperliquid mainnet cryptography statement
      published: null
      accessed: 2026-12-10
      quote: depends on secp256k1 ECDSA for both user and validator signatures
summary: Hyperliquid identifies secp256k1 ECDSA for user and validator signatures on the production L1. The node guide documents the operator binary and peer connectivity. The peer session key agreement remains unresolved.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/hyperliquid-dex/node
---

Hyperliquid identifies secp256k1 ECDSA for user and validator signatures on the production L1. The node guide documents the operator binary and peer connectivity. The peer session key agreement remains unresolved.

## Node release

The project distributes an unversioned hl-visor launcher that manages hl-node updates. The official repository supplied no latest tagged release. [Hyperliquid node source](https://raw.githubusercontent.com/hyperliquid-dex/node/main/README.md)

## Post-quantum signatures

The team expects a proposal in Q1 2027, with testnet and mainnet work to follow. “A technical proposal is expected to be shared in Q1 2027” [Publisher statement](https://x.com/HyperliquidX/status/2128757622732197970)
