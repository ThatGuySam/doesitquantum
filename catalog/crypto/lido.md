---
schema_version: 3
description: Lido on Ethereum pools ether and delegates it to staking node operators.
description_source: https://github.com/lidofinance/core
latest_known_version: v4.1.0
latest_known_version_source: https://github.com/lidofinance/core/releases/tag/v4.1.0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: lido
name: Lido on Ethereum
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-applicable
  algorithm: null
  note: The reviewed smart contracts execute on the host chain and have no peer key-establishment protocol.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/lidofinance/core/v4.1.0/README.md
      title: README.md
      published: null
      accessed: 2026-12-10
      quote: Lido
signatures:
  status: not-pq
  algorithm: BLS12-381, ECDSA, and ERC-1271 delegation
  note: Ethereum validator deposits use BLS. The contract helper also handles ECDSA account signatures and delegates contract-account checks.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/lidofinance/core/v4.1.0/contracts/common/lib/SignatureUtils.sol
      title: SignatureUtils.sol
      published: null
      accessed: 2026-12-10
      quote: and the signature is a ECDSA signature generated using its private key.
    - url: https://raw.githubusercontent.com/lidofinance/core/v4.1.0/contracts/0.4.24/lib/SigningKeys.sol
      title: SigningKeys.sol
      published: null
      accessed: 2026-12-10
      quote: uint64 internal constant SIGNATURE_LENGTH = 96;
    - url: https://raw.githubusercontent.com/ethereum/consensus-specs/master/specs/phase0/beacon-chain.md
      title: beacon-chain.md
      published: null
      accessed: 2026-12-10
      quote: BLS12-381
summary: Ethereum validator deposits use BLS. The contract helper also handles ECDSA account signatures and delegates contract-account checks.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/lidofinance/core
---

Ethereum validator deposits use BLS. The contract helper also handles ECDSA account signatures and delegates contract-account checks.

[Source repository](https://github.com/lidofinance/core) · [License](https://raw.githubusercontent.com/lidofinance/core/v4.1.0/LICENSE) (GPL-3.0) · [Release v4.1.0](https://github.com/lidofinance/core/releases/tag/v4.1.0)
