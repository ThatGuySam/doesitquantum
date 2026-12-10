---
schema_version: 3
description: Sky Lending implements collateralized borrowing through the Dai Stablecoin System contracts.
description_source: https://github.com/sky-ecosystem/dss
latest_known_version: 1.3.0
latest_known_version_source: https://github.com/sky-ecosystem/dss/tree/1.3.0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: sky-lending
name: Sky Lending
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
    - url: https://raw.githubusercontent.com/sky-ecosystem/dss/1.3.0/README.md
      title: README.md
      published: null
      accessed: 2026-12-10
      quote: core smart contract code
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: The Dai permit implementation recovers the holder account from a typed signature.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/sky-ecosystem/dss/1.3.0/src/dai.sol
      title: dai.sol
      published: null
      accessed: 2026-12-10
      quote: holder == ecrecover(digest, v, r, s)
summary: The Dai permit implementation recovers the holder account from a typed signature.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/sky-ecosystem/dss
---

The Dai permit implementation recovers the holder account from a typed signature.

[Source repository](https://github.com/sky-ecosystem/dss) · [License](https://raw.githubusercontent.com/sky-ecosystem/dss/1.3.0/COPYING) (AGPL-3.0) · [Release 1.3.0](https://github.com/sky-ecosystem/dss/tree/1.3.0)
