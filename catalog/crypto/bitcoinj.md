---
schema_version: 3
description: bitcoinj is a Java library for Bitcoin wallets, transactions, and peers.
description_source: https://github.com/bitcoinj/bitcoinj
latest_known_version: v0.17.1
latest_known_version_source: https://github.com/bitcoinj/bitcoinj/releases/tag/v0.17.1
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: bitcoinj
name: bitcoinj
kind: package
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: unknown
  algorithm: null
  note: The reviewed Bitcoin peer code handles version and version-ack messages. Other network configurations were unresolved.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/bitcoinj/bitcoinj/v0.17.1/core/src/main/java/org/bitcoinj/core/Peer.java
      title: Peer.java
      published: null
      accessed: 2026-12-10
      quote: sendMessage(new VersionAck());
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: The ECKey signing path uses the Bitcoin curve and ECDSA.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/bitcoinj/bitcoinj/v0.17.1/core/src/main/java/org/bitcoinj/crypto/ECKey.java
      title: ECKey.java
      published: null
      accessed: 2026-12-10
      quote: The ECDSA algorithm supports
    - url: https://raw.githubusercontent.com/bitcoinj/bitcoinj/v0.17.1/core/src/main/java/org/bitcoinj/crypto/ECKey.java
      title: ECKey.java
      published: null
      accessed: 2026-12-10
      quote: The parameters of the secp256k1 curve that Bitcoin uses.
summary: The ECKey signing path uses the Bitcoin curve and ECDSA. The reviewed Bitcoin peer code handles version and version-ack messages. Other network configurations were unresolved.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/bitcoinj/bitcoinj
---

The ECKey signing path uses the Bitcoin curve and ECDSA. The reviewed Bitcoin peer code handles version and version-ack messages. Other network configurations were unresolved.

[Source repository](https://github.com/bitcoinj/bitcoinj) · [License](https://raw.githubusercontent.com/bitcoinj/bitcoinj/v0.17.1/COPYING) (Apache-2.0) · [Release v0.17.1](https://github.com/bitcoinj/bitcoinj/releases/tag/v0.17.1)
