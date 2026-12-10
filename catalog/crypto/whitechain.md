---
schema_version: 3
description: Whitechain is an OP Stack Ethereum layer 2 whose native gas asset is WBT.
description_source: https://whitechain.io/blog/start-building-on-whitechain
latest_known_version: v2.8.2
latest_known_version_source: https://github.com/whitechain-labs/node/blob/main/docker-compose.yml
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: This mainnet uses public-key signatures for transaction authorization.
aliases: []
id: whitechain
name: Whitechain
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: secp256k1 ECDH on execution devp2p
  note: The published full-snap node uses devp2p on the execution leg. The separately configured rollup peer and public RPC legs can use other transport settings.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/whitechain-labs/node/main/README.md
      title: Whitechain full-snap configuration
      published: null
      accessed: 2026-12-10
      quote: uses reth discovery (UDP `30303`) and devp2p (TCP `30303`)
    - url: https://raw.githubusercontent.com/whitechain-labs/node/main/docker-compose.yml
      title: Whitechain operator Docker Compose
      published: null
      accessed: 2026-12-10
      quote: op-reth:v2.8.2
    - url: https://raw.githubusercontent.com/ethereum-optimism/reth/op-v2.6.0-2/crates/net/ecies/src/algorithm.rs
      title: Whitechain upstream RLPx key derivation
      published: null
      accessed: 2026-12-10
      quote: secp256k1::ecdh::shared_secret_point(public_key, secret_key)
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: Standard EVM user transactions use secp256k1 ECDSA on the current Whitechain L2.
  since_version: null
  sources:
    - url: https://whitechain.io/blog/start-building-on-whitechain
      title: Whitechain mainnet operator introduction
      published: null
      accessed: 2026-12-10
      quote: Whitechain is an EVM-equivalent OP Stack Layer 2
    - url: https://raw.githubusercontent.com/ethereum-optimism/optimism/op-reth/v2.8.2/rust/op-alloy/crates/consensus/src/transaction/envelope.rs
      title: OP Stack signed transaction envelope
      published: null
      accessed: 2026-12-10
      quote: Eip1559(Signed<TxEip1559>)
    - url: https://raw.githubusercontent.com/ethereum/go-ethereum/v1.17.11/core/types/transaction_signing.go
      title: Go Ethereum transaction signing
      published: null
      accessed: 2026-12-10
      quote: using secp256k1
summary: Standard EVM user transactions use secp256k1 ECDSA on the current Whitechain L2. The published full-snap node uses devp2p on the execution leg. The separately configured rollup peer and public RPC legs can use other transport settings.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/whitechain-labs/node
---

Standard EVM user transactions use secp256k1 ECDSA on the current Whitechain L2. The published full-snap node uses devp2p on the execution leg. The separately configured rollup peer and public RPC legs can use other transport settings.

## Node release

Whitechain pins op-reth v2.8.2 and op-node v1.19.11 in its published bundle. Upstream component tags move independently. [Whitechain node source](https://github.com/whitechain-labs/node/blob/main/docker-compose.yml)

## Post-quantum signatures

No Whitechain-specific activation or schedule was verified. [OP Stack upstream roadmap](https://optimism.io/blog/a-post-quantum-roadmap-for-the-superchain)
