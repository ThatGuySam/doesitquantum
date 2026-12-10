---
schema_version: 3
description: Somnia is an EVM-compatible layer-1 blockchain.
description_source: https://docs.somnia.network/blockchain/networks
latest_known_version: somnia-c2ebe4eae665079-release
latest_known_version_source: https://docs.somnia.network/developer/network-info/somnia-mainnet-releases
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: This mainnet uses public-key signatures for transaction authorization.
aliases: []
id: somnia
name: Somnia
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: needs-info
  algorithm: TLS at public HTTPS RPC
  note: Mainnet documents HTTPS RPC for wallet-to-node traffic. The negotiated key agreement group and the validator peer handshake remain unresolved.
  since_version: null
  sources:
    - url: https://docs.somnia.network/blockchain/networks
      title: Somnia network endpoints
      published: null
      accessed: 2026-12-10
      quote: https://api.infra.mainnet.somnia.network
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: Standard EVM transactions on Somnia use secp256k1 ECDSA. Validator registration additionally references BLS.
  since_version: null
  sources:
    - url: https://docs.somnia.network/developer/json-rpc-api
      title: Somnia JSON-RPC reference
      published: null
      accessed: 2026-12-10
      quote: ECDSA signature verification failed
    - url: https://raw.githubusercontent.com/ethereum/go-ethereum/v1.17.11/core/types/transaction_signing.go
      title: Go Ethereum transaction signing
      published: null
      accessed: 2026-12-10
      quote: using secp256k1
    - url: https://docs.somnia.network/markets/somnia-markets/typescript/native
      title: Somnia validator registration
      published: null
      accessed: 2026-12-10
      quote: the secp256k1 and BLS public keys
summary: Standard EVM transactions on Somnia use secp256k1 ECDSA. Validator registration additionally references BLS. Mainnet documents HTTPS RPC for wallet-to-node traffic. The negotiated key agreement group and the validator peer handshake remain unresolved.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://docs.somnia.network/developer/json-rpc-api
---

Standard EVM transactions on Somnia use secp256k1 ECDSA. Validator registration additionally references BLS. Mainnet documents HTTPS RPC for wallet-to-node traffic. The negotiated key agreement group and the validator peer handshake remain unresolved.

## Node release

The latest documented mainnet node release is the Jig hard fork build, activated August 6, 2026. Public live fleet versions were unresolved. [Somnia node source](https://docs.somnia.network/developer/network-info/somnia-mainnet-releases)

## Post-quantum signatures

No shipped post-quantum account transaction scheme or first-party activation schedule was verified.
