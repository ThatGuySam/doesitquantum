---
schema_version: 3
description: Morpho Blue is an Ethereum lending protocol with isolated markets.
description_source: https://github.com/morpho-org/morpho-blue
latest_known_version: v1.0.0
latest_known_version_source: https://github.com/morpho-org/morpho-blue/releases/tag/v1.0.0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: morpho
name: Morpho Blue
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
    - url: https://raw.githubusercontent.com/morpho-org/morpho-blue/v1.0.0/src/Morpho.sol
      title: Morpho.sol
      published: null
      accessed: 2026-12-10
      quote: contract Morpho
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: The reviewed signed authorization path recovers an EVM account from the signature.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/morpho-org/morpho-blue/v1.0.0/src/Morpho.sol
      title: Morpho.sol
      published: null
      accessed: 2026-12-10
      quote: address signatory = ecrecover(digest, signature.v, signature.r, signature.s);
summary: The reviewed signed authorization path recovers an EVM account from the signature.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/morpho-org/morpho-blue
---

The reviewed signed authorization path recovers an EVM account from the signature.

[Source repository](https://github.com/morpho-org/morpho-blue) · [License](https://raw.githubusercontent.com/morpho-org/morpho-blue/v1.0.0/LICENSE) (GPL-2.0-or-later since the BUSL change date) · [Release v1.0.0](https://github.com/morpho-org/morpho-blue/releases/tag/v1.0.0)
