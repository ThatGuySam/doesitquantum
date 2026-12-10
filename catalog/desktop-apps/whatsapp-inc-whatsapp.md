---
schema_version: 3
description: null
description_source: null
latest_known_version: 2.2646.104.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9PLM9XGG6VKS%2C9P6K58THS811%2C9NKSQGP7F2NH%2C9NCBCSZSJRSB%2C9NH2GPH4JZS4%2C9NBLGGH5L9XT%2C9WZDNCRFJ2WL%2C9WZDNCRFJ3PV%2C9NP83LWLPZ9K%2C9N9PHDT62W94&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9NKSQGP7F2NH
distributions:
  - platform: windows
    store: microsoft-store
    id: 9NKSQGP7F2NH
    url: https://apps.microsoft.com/detail/9NKSQGP7F2NH?hl=en-US&gl=US
id: whatsapp-inc-whatsapp
name: WhatsApp (Windows)
kind: app
ecosystem: desktop-apps
vendor: WhatsApp Inc.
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
upstream_url: https://apps.microsoft.com/detail/9NKSQGP7F2NH?hl=en-US&gl=US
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
