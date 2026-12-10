---
schema_version: 3
description: Arbitrum One is an Ethereum optimistic rollup that uses the Nitro node.
description_source: https://docs.arbitrum.io/how-arbitrum-works/inside-arbitrum-nitro
latest_known_version: v3.13.0
latest_known_version_source: https://github.com/OffchainLabs/nitro/releases/tag/v3.13.0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: This mainnet uses public-key signatures for transaction authorization.
aliases: []
id: arbitrum-one
name: Arbitrum One
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: needs-info
  algorithm: TLS on public sequencer feed
  note: The published Arbitrum One sequencer feed uses TLS WebSocket. The deployed handshake group remains unresolved. Local relays and Ethereum L1 data retrieval are separate legs.
  since_version: null
  sources:
    - url: https://docs.arbitrum.io/run-a-node/run-feed-relay
      title: Run a Nitro feed relay
      published: null
      accessed: 2026-12-10
      quote: wss://arb1-feed.arbitrum.io/feed
    - url: https://raw.githubusercontent.com/OffchainLabs/nitro/v3.13.0/broadcastclient/broadcastclient.go
      title: Nitro broadcast client
      published: null
      accessed: 2026-12-10
      quote: "MinVersion: tls.VersionTLS12"
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: Standard Nitro EVM transactions are signed with secp256k1 ECDSA. Contract account authorization can differ.
  since_version: null
  sources:
    - url: https://docs.arbitrum.io/how-arbitrum-works/inside-arbitrum-nitro
      title: Inside Arbitrum Nitro
      published: null
      accessed: 2026-12-10
      quote: signs it with their wallet
    - url: https://raw.githubusercontent.com/OffchainLabs/go-ethereum/282af63b9086edbad2ec015ab27dfac48b1ac483/core/types/transaction_signing.go
      title: Nitro-pinned transaction signing
      published: null
      accessed: 2026-12-10
      quote: using secp256k1
summary: Standard Nitro EVM transactions are signed with secp256k1 ECDSA. Contract account authorization can differ. The published Arbitrum One sequencer feed uses TLS WebSocket. The deployed handshake group remains unresolved. Local relays and Ethereum L1 data retrieval are separate legs.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/OffchainLabs/nitro
---

Standard Nitro EVM transactions are signed with secp256k1 ECDSA. Contract account authorization can differ. The published Arbitrum One sequencer feed uses TLS WebSocket. The deployed handshake group remains unresolved. Local relays and Ethereum L1 data retrieval are separate legs.

## Node release

Nitro v3.13.0 is the latest published release found. The Arbitrum One entry identifies the network and its Nitro client. [Arbitrum One node source](https://github.com/OffchainLabs/nitro/releases/tag/v3.13.0)

## Post-quantum signatures

Offchain Labs lists post-quantum research. A mainnet activation or dated commitment remains unverified. “post-quantum security to future-proof the onchain economy” [Publisher statement](https://www.offchain.io/offchainlabs)
