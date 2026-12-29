---
schema_version: 3
description: "WhatsApp for Android lets people chat and send stickers."
description_source: https://raw.githubusercontent.com/WhatsApp/stickers/37df3eba62e819db8b59a11c987f7e2f259889ad/Android/README.md
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: play/com.whatsapp
distributions:
  - platform: android
    store: play
    id: com.whatsapp
    url: https://play.google.com/store/apps/details?id=com.whatsapp&hl=en_US&gl=US
id: com.whatsapp
name: WhatsApp (Android)
kind: app
ecosystem: android-apps
vendor: WhatsApp LLC
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-pq
  since_version: null
  algorithm: Curve25519 ECDH
  note: WhatsApp’s October 2026 specification uses Curve25519 for chat session setup and the long-running client-to-chat-server Noise channel.
  sources:
    - id: whatsapp-key
      url: https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf
      title: WhatsApp Encryption Overview v10, pp. 13–14
      published: 2026-10-30
      quote: an ephemeral Curve25519 key pair
      accessed: 2026-12-10
    - id: whatsapp-noise
      url: https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf
      title: WhatsApp Encryption Overview v10, p. 35
      published: 2026-10-30
      quote: using Noise Pipes with Curve25519, AES-GCM, and SHA256
      accessed: 2026-12-10
signatures:
  status: not-pq
  since_version: null
  algorithm: Curve25519
  note: WhatsApp documents classical Curve25519 signatures for linking companion devices.
  sources:
    - id: whatsapp-sign
      url: https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf
      title: WhatsApp Encryption Overview v10, p. 5
      published: 2026-10-30
      quote: A Curve25519 signature
      accessed: 2026-12-10
summary: WhatsApp’s October 2026 specification uses Curve25519 for chat session setup and the long-running client-to-chat-server Noise channel.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://play.google.com/store/apps/details?id=com.whatsapp&hl=en_US&gl=US
priority: high
statements:
  - url: https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf
    title: WhatsApp Encryption Overview v10, pp. 13–14
    published: 2026-10-30
    quote: an ephemeral Curve25519 key pair
    accessed: 2026-12-10
    kind: documentation
    publisher: WhatsApp
statement_hosts:
  - www.whatsapp.com
---

WhatsApp’s October 2026 specification uses Curve25519 for chat session setup and the long-running client-to-chat-server Noise channel.

## Official statements

- [WhatsApp Encryption Overview v10, pp. 13–14](<https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf>) · 2026-10-30
