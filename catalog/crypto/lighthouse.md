---
schema_version: 3
description: Lighthouse is a Rust Ethereum consensus client.
description_source: https://github.com/sigp/lighthouse
latest_known_version: v8.3.3
latest_known_version_source: https://github.com/sigp/lighthouse/releases/tag/v8.3.3
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: lighthouse
name: Lighthouse
kind: software
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: X25519 (libp2p Noise)
  note: Ethereum consensus peer transport, supported by the tagged libp2p Noise dependency.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/sigp/lighthouse/v8.3.3/Cargo.lock
      title: Cargo.lock
      published: null
      accessed: 2026-12-10
      quote: name = "libp2p-noise"
    - url: https://raw.githubusercontent.com/libp2p/specs/master/noise/README.md
      title: README.md
      published: null
      accessed: 2026-12-10
      quote: Noise_XX_25519_ChaChaPoly_SHA256
signatures:
  status: not-pq
  algorithm: BLS12-381
  note: Validator signing uses the Ethereum consensus BLS specification.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/sigp/lighthouse/v8.3.3/crypto/bls/src/lib.rs
      title: lib.rs
      published: null
      accessed: 2026-12-10
      quote: several BLS implementations
    - url: https://raw.githubusercontent.com/ethereum/consensus-specs/master/specs/phase0/beacon-chain.md
      title: beacon-chain.md
      published: null
      accessed: 2026-12-10
      quote: BLS12-381
summary: Validator signing uses the Ethereum consensus BLS specification. Ethereum consensus peer transport, supported by the tagged libp2p Noise dependency. The Ethereum Foundation roadmap describes protocol-level migration. Client-specific shipping was unresolved.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/sigp/lighthouse
---

Validator signing uses the Ethereum consensus BLS specification. Ethereum consensus peer transport, supported by the tagged libp2p Noise dependency. The Ethereum Foundation roadmap describes protocol-level migration. Client-specific shipping was unresolved.

[Source repository](https://github.com/sigp/lighthouse) · [License](https://raw.githubusercontent.com/sigp/lighthouse/v8.3.3/LICENSE) (Apache-2.0) · [Release v8.3.3](https://github.com/sigp/lighthouse/releases/tag/v8.3.3)

## Post-quantum work

- “Replacing the validator signature scheme (BLS) with post-quantum alternatives” [pq.ethereum.org](https://pq.ethereum.org/)
