---
schema_version: 3
description: Canton Network synchronizes transactions across permissioned applications.
description_source: https://github.com/digital-asset/canton
latest_known_version: v3.7.7
latest_known_version_source: https://github.com/digital-asset/canton/releases/tag/v3.7.7
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: canton-network
name: Canton Network
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: unknown
  algorithm: P-256 ECIES and RSA-OAEP-SHA256 in the Java provider
  note: The tagged Java crypto provider implements ECIES and RSA-OAEP for participant encryption. Effective provider selection and node-transport key agreement were unresolved.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/digital-asset/canton/v3.7.7/community/base/src/main/scala/com/digitalasset/canton/crypto/provider/jce/JcePureCrypto.scala
      title: JcePureCrypto.scala
      published: null
      accessed: 2026-12-10
      quote: EciesP256HmacSha256Aes128Cbc encryption scheme
    - url: https://raw.githubusercontent.com/digital-asset/canton/v3.7.7/community/base/src/main/scala/com/digitalasset/canton/crypto/provider/jce/JcePureCrypto.scala
      title: JcePureCrypto.scala
      published: null
      accessed: 2026-12-10
      quote: private object RsaOaepSha256Params
signatures:
  status: unknown
  algorithm: Ed25519; experimental ML-DSA-65
  note: The operator supports classical signing and the foundation reports experimental ML-DSA. Mainnet activation was scheduled for December 19, 2026. Production default and per-participant configuration were unresolved.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/digital-asset/canton/v3.7.7/community/base/src/main/scala/com/digitalasset/canton/crypto/CryptoSchemes.scala
      title: CryptoSchemes.scala
      published: null
      accessed: 2026-12-10
      quote: default algorithm = Ed25519
    - url: https://canton.foundation/accelerating-canton-networks-post-quantum-roadmap-ml-dsa-activation-in-december-2026/
      title: Canton Foundation activation schedule
      published: null
      accessed: 2026-12-10
      quote: Canton Network will activate ML-DSA on MainNet
summary: The operator supports classical signing and the foundation reports experimental ML-DSA. Mainnet activation was scheduled for December 19, 2026. Production default and per-participant configuration were unresolved. The tagged Java crypto provider implements ECIES and RSA-OAEP for participant encryption. Effective provider selection and node-transport key agreement were unresolved. Foundation reports experimental ML-DSA-65 and schedules mainnet activation for December 19, 2026.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://github.com/digital-asset/canton
---

The operator supports classical signing and the foundation reports experimental ML-DSA. Mainnet activation was scheduled for December 19, 2026. Production default and per-participant configuration were unresolved. The tagged Java crypto provider implements ECIES and RSA-OAEP for participant encryption. Effective provider selection and node-transport key agreement were unresolved. Foundation reports experimental ML-DSA-65 and schedules mainnet activation for December 19, 2026.

[Source repository](https://github.com/digital-asset/canton) · [License](https://raw.githubusercontent.com/digital-asset/canton/v3.7.7/LICENSE.txt) (Apache-2.0) · [Release v3.7.7](https://github.com/digital-asset/canton/releases/tag/v3.7.7)

## Post-quantum work

- “available in experimental mode” [accelerating-canton-networks-post-quantum-roadmap-ml-dsa-activation-in-december-2026](https://canton.foundation/accelerating-canton-networks-post-quantum-roadmap-ml-dsa-activation-in-december-2026/)
