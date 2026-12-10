---
schema_version: 3
description: Bittensor is the Subtensor blockchain for registering and rewarding machine-learning networks.
description_source: https://github.com/RaoFoundation/subtensor
latest_known_version: v499
latest_known_version_source: https://github.com/RaoFoundation/subtensor/releases/tag/v499
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: bittensor
name: Bittensor
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: unknown
  algorithm: X25519 on the Noise path
  note: The tagged dependency lock includes libp2p Noise. The effective configured peer transports were unresolved.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/RaoFoundation/subtensor/v499/Cargo.lock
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
  status: pq-opt-in
  algorithm: ML-DSA-65, Falcon-512 and Falcon-1024; ordinary accounts use sr25519, Ed25519 or ECDSA
  note: Native transaction authorization supports optional post-quantum accounts. The ordinary account types remain available. Use a post-quantum account and compatible signing tools. Rotating accounts also require on-chain registration with a deposit.
  since_version: v488
  sources:
    - url: https://bittensor.ai/learn/staking/post-quantum-accounts
      title: post-quantum-accounts
      published: null
      accessed: 2026-12-10
      quote: arrived with runtime 488 at block 9,442,681 and is switched on for mainnet.
    - url: https://bittensor.ai/learn/staking/post-quantum-accounts
      title: post-quantum-accounts
      published: null
      accessed: 2026-12-10
      quote: elliptic-curve keys (sr25519, ed25519 or ecdsa)
    - url: https://raw.githubusercontent.com/RaoFoundation/subtensor/v499/docs/design/ml-dsa-accounts-spec.md
      title: ml-dsa-accounts-spec.md
      published: null
      accessed: 2026-12-10
      quote: The account uses ML-DSA alone for authorization.
    - url: https://raw.githubusercontent.com/RaoFoundation/subtensor/v499/docs/design/falcon-accounts.md
      title: falcon-accounts.md
      published: null
      accessed: 2026-12-10
      quote: Falcon-512 and Falcon-1024
  requires:
    - client-upgrade-config
summary: Native transaction authorization supports optional post-quantum accounts. The ordinary account types remain available. The tagged dependency lock includes libp2p Noise. The effective configured peer transports were unresolved. The runtime 488 account types are live on mainnet, with fixed and rotating post-quantum authorization.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/RaoFoundation/subtensor
---

Native transaction authorization supports optional post-quantum accounts. The ordinary account types remain available. The tagged dependency lock includes libp2p Noise. The effective configured peer transports were unresolved. The runtime 488 account types are live on mainnet, with fixed and rotating post-quantum authorization.

[Source repository](https://github.com/RaoFoundation/subtensor) · [License](https://raw.githubusercontent.com/RaoFoundation/subtensor/v499/LICENSE) (Apache-2.0) · [Release v499](https://github.com/RaoFoundation/subtensor/releases/tag/v499)

## Post-quantum work

- “The account uses ML-DSA alone for authorization.” [ml-dsa-accounts-spec.md](https://raw.githubusercontent.com/RaoFoundation/subtensor/v499/docs/design/ml-dsa-accounts-spec.md)
- “Falcon wallets use the original Falcon padded signature format.” [falcon-accounts.md](https://raw.githubusercontent.com/RaoFoundation/subtensor/v499/docs/design/falcon-accounts.md)
