---
schema_version: 3
description: Geth is the Go execution client for Ethereum.
description_source: https://github.com/ethereum/go-ethereum
latest_known_version: v1.17.11
latest_known_version_source: https://github.com/ethereum/go-ethereum/releases/tag/v1.17.11
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: geth
name: Geth
kind: software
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
    - url: https://raw.githubusercontent.com/ethereum/go-ethereum/v1.17.11/p2p/rlpx/rlpx.go
      title: rlpx.go
      published: null
      accessed: 2026-12-10
      quote: h.randomPrivKey.GenerateShared(h.remoteRandomPub
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: Standard Ethereum transactions processed by the execution client.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/ethereum/go-ethereum/v1.17.11/core/types/transaction_signing.go
      title: transaction_signing.go
      published: null
      accessed: 2026-12-10
      quote: using secp256k1
    - url: https://raw.githubusercontent.com/ethereum/go-ethereum/v1.17.11/core/types/transaction_signing.go
      title: transaction_signing.go
      published: null
      accessed: 2026-12-10
      quote: sig, err := crypto.Sign(h[:], prv)
summary: Standard Ethereum transactions processed by the execution client. RLPx peer handshake. JSON-RPC TLS is a separate connection. The Ethereum Foundation roadmap describes protocol-level migration. Client-specific shipping was unresolved.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/ethereum/go-ethereum
---

Standard Ethereum transactions processed by the execution client. RLPx peer handshake. JSON-RPC TLS is a separate connection. The Ethereum Foundation roadmap describes protocol-level migration. Client-specific shipping was unresolved.

[Source repository](https://github.com/ethereum/go-ethereum) · [License](https://raw.githubusercontent.com/ethereum/go-ethereum/v1.17.11/COPYING) (LGPL-3.0) · [Release v1.17.11](https://github.com/ethereum/go-ethereum/releases/tag/v1.17.11)

## Post-quantum work

- “Replacing the validator signature scheme (BLS) with post-quantum alternatives” [pq.ethereum.org](https://pq.ethereum.org/)
