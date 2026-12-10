---
schema_version: 3
description: Mantle is an Ethereum layer-2 blockchain based on the OP Stack.
description_source: https://github.com/mantle-xyz/mantle-v2
latest_known_version: v1.7.0
latest_known_version_source: https://github.com/mantle-xyz/mantle-v2/releases/tag/v1.7.0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: mantle
name: Mantle
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: X25519 (libp2p Noise)
  note: The rollup node offers Noise for peer transport.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/mantle-xyz/mantle-v2/v1.7.0/op-node/p2p/host.go
      title: host.go
      published: null
      accessed: 2026-12-10
      quote: return libp2p.Security(noise.ID, noise.New)
    - url: https://raw.githubusercontent.com/libp2p/specs/master/noise/README.md
      title: README.md
      published: null
      accessed: 2026-12-10
      quote: Noise_XX_25519_ChaChaPoly_SHA256
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: The reviewed Mantle OP Stack release signs standard EVM transactions through its crypto signer.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/mantle-xyz/mantle-v2/v1.7.0/op-service/crypto/signature.go
      title: signature.go
      published: null
      accessed: 2026-12-10
      quote: crypto.Sign(signer.Hash(tx).Bytes(), key)
    - url: https://raw.githubusercontent.com/ethereum/go-ethereum/v1.17.11/core/types/transaction_signing.go
      title: transaction_signing.go
      published: null
      accessed: 2026-12-10
      quote: using secp256k1
summary: The reviewed Mantle OP Stack release signs standard EVM transactions through its crypto signer. The rollup node offers Noise for peer transport. The upstream OP Stack has a post-quantum roadmap. Mantle’s adoption schedule was unresolved.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/mantle-xyz/mantle-v2
---

The reviewed Mantle OP Stack release signs standard EVM transactions through its crypto signer. The rollup node offers Noise for peer transport. The upstream OP Stack has a post-quantum roadmap. Mantle’s adoption schedule was unresolved.

[Source repository](https://github.com/mantle-xyz/mantle-v2) · [License](https://raw.githubusercontent.com/mantle-xyz/mantle-v2/v1.7.0/LICENSE) (MIT) · [Release v1.7.0](https://github.com/mantle-xyz/mantle-v2/releases/tag/v1.7.0)

## Post-quantum work

- “OP Stack chains will inherit a common roadmap” [a-post-quantum-roadmap-for-the-superchain](https://optimism.io/blog/a-post-quantum-roadmap-for-the-superchain)
