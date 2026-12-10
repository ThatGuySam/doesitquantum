---
schema_version: 3
description: SparkLend is a lending market based on the Aave V3 contract code.
description_source: https://github.com/sparkdotfi/sparklend-v1-core
latest_known_version: v1.0.0
latest_known_version_source: https://github.com/sparkdotfi/sparklend-v1-core/releases/tag/v1.0.0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: spark-lend
name: SparkLend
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
    - url: https://raw.githubusercontent.com/sparkdotfi/sparklend-v1-core/v1.0.0/README.md
      title: README.md
      published: null
      accessed: 2026-12-10
      quote: smart contracts source code and markets configuration
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: The AToken permit path verifies the owner’s signature through EVM ecrecover.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/sparkdotfi/sparklend-v1-core/v1.0.0/contracts/protocol/tokenization/AToken.sol
      title: AToken.sol
      published: null
      accessed: 2026-12-10
      quote: owner == ecrecover(digest, v, r, s)
summary: The AToken permit path verifies the owner’s signature through EVM ecrecover.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/sparkdotfi/sparklend-v1-core
---

The AToken permit path verifies the owner’s signature through EVM ecrecover.

[Source repository](https://github.com/sparkdotfi/sparklend-v1-core) · [License](https://raw.githubusercontent.com/sparkdotfi/sparklend-v1-core/v1.0.0/LICENSE.md) (MIT since the BUSL change date) · [Release v1.0.0](https://github.com/sparkdotfi/sparklend-v1-core/releases/tag/v1.0.0)
