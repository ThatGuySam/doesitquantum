---
schema_version: 3
description: null
description_source: null
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The publisher documents public-key cryptography for its communication service.
aliases: []
registry: play/com.discord
distributions:
  - platform: android
    store: play
    id: com.discord
    url: https://play.google.com/store/apps/details?id=com.discord&hl=en_US&gl=US
id: com.discord
name: Discord - Talk, Play, Hang Out
kind: app
ecosystem: android-apps
vendor: Discord Inc.
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  since_version: null
  algorithm: P-256 DHKEM
  note: Discord DAVE v1 uses classical P-256 for MLS group key exchange in eligible voice and video calls.
  sources:
    - url: https://github.com/discord/dave-protocol/blob/main/protocol.md
      title: Discord DAVE Protocol Whitepaper
      quote: DHKEMP256_AES128GCM_SHA256_P256 (MLS ciphersuite 2)
      accessed: 2026-12-10
      published: null
signatures:
  status: not-pq
  since_version: null
  algorithm: ECDSA P-256
  note: Discord DAVE v1 uses the MLS P-256 ciphersuite, including classical P-256 signatures.
  sources:
    - url: https://github.com/discord/dave-protocol/blob/main/protocol.md
      title: Discord DAVE Protocol Whitepaper
      quote: DHKEMP256_AES128GCM_SHA256_P256 (MLS ciphersuite 2)
      accessed: 2026-12-10
      published: null
summary: Discord’s documented DAVE v1 voice and video encryption uses classical P-256 key exchange and signatures.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://play.google.com/store/apps/details?id=com.discord&hl=en_US&gl=US
priority: high
---

Discord’s documented DAVE v1 voice and video encryption uses classical P-256 key exchange and signatures.
