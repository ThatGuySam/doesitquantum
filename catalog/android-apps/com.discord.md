---
schema_version: 3
description: Discord lets groups talk by text, voice or video, including while playing games.
description_source: https://play.google.com/store/apps/details?id=com.discord&hl=en_US&gl=US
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
name: Discord for Android
kind: app
ecosystem: android-apps
vendor: Discord Inc.
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  since_version: null
  algorithm: P-256 DHKEM
  note: Discord DAVE v1 uses classical P-256 for MLS group key exchange in eligible voice and video calls. Text chat and service HTTPS are outside this DAVE evidence.
  sources:
    - url: https://github.com/discord/dave-protocol/blob/main/protocol.md
      title: Discord DAVE Protocol Whitepaper
      quote: DHKEMP256_AES128GCM_SHA256_P256 (MLS ciphersuite 2)
      accessed: 2026-12-10
      published: null
    - id: discord-dave
      url: https://daveprotocol.com/
      title: DAVE Protocol Whitepaper
      published: null
      quote: MLS ciphersuite is DHKEMP256_AES128GCM_SHA256_P256 (MLS ciphersuite 2)
      accessed: 2026-12-10
    - id: discord-rollout
      url: https://discord.com/blog/bringing-dave-to-all-discord-platforms
      title: Bringing DAVE to All Discord Platforms
      published: 2025-09-02
      quote: Starting March 1st 2026, clients and apps without DAVE support will no longer be able to participate in Discord calls.
      accessed: 2026-12-10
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
    - id: discord-dave-signatures
      url: https://daveprotocol.com/
      title: DAVE Protocol Whitepaper
      published: null
      quote: MLS ciphersuite is DHKEMP256_AES128GCM_SHA256_P256 (MLS ciphersuite 2)
      accessed: 2026-12-10
summary: Discord’s documented DAVE v1 voice and video encryption uses classical P-256 key exchange and signatures.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://play.google.com/store/apps/details?id=com.discord&hl=en_US&gl=US
priority: high
statements:
  - url: https://daveprotocol.com/
    title: DAVE Protocol Whitepaper
    published: null
    quote: MLS ciphersuite is DHKEMP256_AES128GCM_SHA256_P256 (MLS ciphersuite 2)
    accessed: 2026-12-10
    kind: documentation
    publisher: Discord
statement_hosts:
  - daveprotocol.com
---

Discord’s documented DAVE v1 voice and video encryption uses classical P-256 key exchange and signatures.

## Official statements

- [DAVE Protocol Whitepaper](<https://daveprotocol.com/>) · read 2026-12-10
