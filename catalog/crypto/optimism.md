---
schema_version: 3
description: OP Mainnet is the original Ethereum layer-2 blockchain built on the OP Stack.
description_source: https://github.com/ethereum-optimism/optimism
latest_known_version: op-node/v1.22.0
latest_known_version_source: https://github.com/ethereum-optimism/optimism/releases/tag/op-node/v1.22.0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: optimism
name: OP Mainnet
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
    - url: https://raw.githubusercontent.com/ethereum-optimism/optimism/op-node/v1.22.0/op-node/p2p/host.go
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
  note: Standard EVM transaction signing in the reviewed OP Stack release.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/ethereum-optimism/optimism/op-node/v1.22.0/op-service/crypto/signature.go
      title: signature.go
      published: null
      accessed: 2026-12-10
      quote: crypto.Sign(signer.Hash(tx).Bytes(), key)
    - url: https://raw.githubusercontent.com/ethereum/go-ethereum/v1.17.11/core/types/transaction_signing.go
      title: transaction_signing.go
      published: null
      accessed: 2026-12-10
      quote: using secp256k1
summary: Standard EVM transaction signing in the reviewed OP Stack release. The rollup node offers Noise for peer transport. OP Labs plans post-quantum signatures for the sequencer and batch submitter.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/ethereum-optimism/optimism
---

Standard EVM transaction signing in the reviewed OP Stack release. The rollup node offers Noise for peer transport. OP Labs plans post-quantum signatures for the sequencer and batch submitter.

[Source repository](https://github.com/ethereum-optimism/optimism) · [License](https://raw.githubusercontent.com/ethereum-optimism/optimism/op-node/v1.22.0/LICENSE) (MIT) · [Release op-node/v1.22.0](https://github.com/ethereum-optimism/optimism/releases/tag/op-node/v1.22.0)

## Post-quantum work

- “The L2 sequencer and batch submitter will transition off ECDSA signatures to post‑quantum signatures.” [a-post-quantum-roadmap-for-the-superchain](https://optimism.io/blog/a-post-quantum-roadmap-for-the-superchain)
