---
schema_version: 3
description: Prysm is a Go Ethereum consensus client.
description_source: https://github.com/OffchainLabs/prysm
latest_known_version: v7.4.0
latest_known_version_source: https://github.com/OffchainLabs/prysm/releases/tag/v7.4.0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: prysm
name: Prysm
kind: software
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: X25519 (libp2p Noise)
  note: Noise peer transport has a classical key agreement.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/OffchainLabs/prysm/v7.4.0/beacon-chain/p2p/options.go
      title: options.go
      published: null
      accessed: 2026-12-10
      quote: libp2p.Security(noise.ID, noise.New)
    - url: https://raw.githubusercontent.com/libp2p/specs/master/noise/README.md
      title: README.md
      published: null
      accessed: 2026-12-10
      quote: Noise_XX_25519_ChaChaPoly_SHA256
signatures:
  status: not-pq
  algorithm: BLS12-381
  note: Validator signing in the reviewed consensus client.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/OffchainLabs/prysm/v7.4.0/crypto/bls/bls.go
      title: bls.go
      published: null
      accessed: 2026-12-10
      quote: BLS12-381 curve and signature scheme
summary: Validator signing in the reviewed consensus client. Noise peer transport has a classical key agreement. The Ethereum Foundation roadmap describes protocol-level migration. Client-specific shipping was unresolved.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/OffchainLabs/prysm
---

Validator signing in the reviewed consensus client. Noise peer transport has a classical key agreement. The Ethereum Foundation roadmap describes protocol-level migration. Client-specific shipping was unresolved.

[Source repository](https://github.com/OffchainLabs/prysm) · [License](https://raw.githubusercontent.com/OffchainLabs/prysm/v7.4.0/LICENSE.md) (GPL-3.0) · [Release v7.4.0](https://github.com/OffchainLabs/prysm/releases/tag/v7.4.0)

## Post-quantum work

- “Replacing the validator signature scheme (BLS) with post-quantum alternatives” [pq.ethereum.org](https://pq.ethereum.org/)
