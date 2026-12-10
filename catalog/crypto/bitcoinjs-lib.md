---
schema_version: 3
description: bitcoinjs-lib builds and processes Bitcoin transactions in JavaScript.
description_source: https://github.com/bitcoinjs/bitcoinjs-lib
latest_known_version: 7.0.5
latest_known_version_source: https://registry.npmjs.org/bitcoinjs-lib/latest
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: bitcoinjs-lib
name: bitcoinjs-lib
kind: package
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-applicable
  algorithm: null
  note: This scope is the local transaction and PSBT library. Network connections and key establishment are outside that API.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/bitcoinjs/bitcoinjs-lib/v7.0.5/README.md
      title: README.md
      published: null
      accessed: 2026-12-10
      quote: Bitcoin
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA and BIP340 Schnorr through caller-supplied signers
  note: The reviewed PSBT paths accept classical Bitcoin signatures. The caller supplies the signing key object.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/bitcoinjs/bitcoinjs-lib/v7.0.5/src/cjs/psbt.cjs
      title: psbt.cjs
      published: null
      accessed: 2026-12-10
      quote: keyPair.signSchnorr(tapKeyHash.hash)
    - url: https://raw.githubusercontent.com/bitcoinjs/bitcoinjs-lib/v7.0.5/src/cjs/psbt.cjs
      title: psbt.cjs
      published: null
      accessed: 2026-12-10
      quote: keyPair.sign(
summary: The reviewed PSBT paths accept classical Bitcoin signatures. The caller supplies the signing key object.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/bitcoinjs/bitcoinjs-lib
---

The reviewed PSBT paths accept classical Bitcoin signatures. The caller supplies the signing key object.

[Source repository](https://github.com/bitcoinjs/bitcoinjs-lib) · [License](https://raw.githubusercontent.com/bitcoinjs/bitcoinjs-lib/v7.0.5/LICENSE) (MIT) · [Release 7.0.5](https://registry.npmjs.org/bitcoinjs-lib/latest)
