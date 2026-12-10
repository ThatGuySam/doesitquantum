---
schema_version: 3
description: Polygon PoS is an Ethereum-compatible proof-of-stake blockchain.
description_source: https://github.com/0xPolygon/bor
latest_known_version: v2.13.0
latest_known_version_source: https://github.com/0xPolygon/bor/releases/tag/v2.13.0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: polygon-pos
name: Polygon PoS
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: secp256k1 ECDH / ECIES
  note: RLPx peer handshake. JSON-RPC TLS is a separate connection.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/0xPolygon/bor/v2.13.0/p2p/rlpx/rlpx.go
      title: rlpx.go
      published: null
      accessed: 2026-12-10
      quote: h.randomPrivKey.GenerateShared(h.remoteRandomPub
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: Standard Bor EVM transactions use classical account signatures.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/0xPolygon/bor/v2.13.0/core/types/transaction_signing.go
      title: transaction_signing.go
      published: null
      accessed: 2026-12-10
      quote: using secp256k1
    - url: https://raw.githubusercontent.com/0xPolygon/bor/v2.13.0/core/types/transaction_signing.go
      title: transaction_signing.go
      published: null
      accessed: 2026-12-10
      quote: crypto.Sign(h[:], prv)
summary: Standard Bor EVM transactions use classical account signatures. RLPx peer handshake. JSON-RPC TLS is a separate connection. Polygon reports devnet verification. The cited Bor pull request does not activate the precompiles.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/0xPolygon/bor
---

Standard Bor EVM transactions use classical account signatures. RLPx peer handshake. JSON-RPC TLS is a separate connection. Polygon reports devnet verification. The cited Bor pull request does not activate the precompiles.

[Source repository](https://github.com/0xPolygon/bor) · [License](https://raw.githubusercontent.com/0xPolygon/bor/v2.13.0/COPYING) (LGPL-3.0) · [Release v2.13.0](https://github.com/0xPolygon/bor/releases/tag/v2.13.0)

## Post-quantum work

- “Native post-quantum signatures are now live on Polygon devnet” [polygon-post-quantum-readiness](https://polygon.technology/blog/polygon-post-quantum-readiness)
- “not activated in any fork” [core/vm: add ML-DSA-65 and SLH-DSA-SHA2-128s verify precompiles](https://api.github.com/repos/0xPolygon/bor/pulls/2516)
