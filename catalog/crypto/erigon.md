---
schema_version: 3
description: Erigon is an Ethereum execution client implemented in Go.
description_source: https://github.com/erigontech/erigon
latest_known_version: v3.8.3
latest_known_version_source: https://github.com/erigontech/erigon/releases/tag/v3.8.3
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: erigon
name: Erigon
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
    - url: https://raw.githubusercontent.com/erigontech/erigon/v3.8.3/p2p/rlpx/rlpx.go
      title: rlpx.go
      published: null
      accessed: 2026-12-10
      quote: h.randomPrivKey.GenerateShared(h.remoteRandomPub
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: The transaction signer implements standard Ethereum account signatures.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/erigontech/erigon/v3.8.3/execution/types/transaction_signing.go
      title: transaction_signing.go
      published: null
      accessed: 2026-12-10
      quote: crypto.Sign(h[:], prv)
    - url: https://raw.githubusercontent.com/erigontech/erigon/v3.8.3/execution/types/transaction_signing.go
      title: transaction_signing.go
      published: null
      accessed: 2026-12-10
      quote: github.com/erigontech/secp256k1
summary: The transaction signer implements standard Ethereum account signatures. RLPx peer handshake. JSON-RPC TLS is a separate connection. The Ethereum Foundation roadmap describes protocol-level migration. Client-specific shipping was unresolved.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/erigontech/erigon
---

The transaction signer implements standard Ethereum account signatures. RLPx peer handshake. JSON-RPC TLS is a separate connection. The Ethereum Foundation roadmap describes protocol-level migration. Client-specific shipping was unresolved.

[Source repository](https://github.com/erigontech/erigon) · [License](https://raw.githubusercontent.com/erigontech/erigon/v3.8.3/COPYING) (LGPL-3.0) · [Release v3.8.3](https://github.com/erigontech/erigon/releases/tag/v3.8.3)

## Post-quantum work

- “Replacing the validator signature scheme (BLS) with post-quantum alternatives” [pq.ethereum.org](https://pq.ethereum.org/)
