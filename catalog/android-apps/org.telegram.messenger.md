---
schema_version: 3
description: "Telegram is a messaging app for Android."
description_source: https://raw.githubusercontent.com/TelegramMessenger/Telegram-Android/4a0740dc2a41e53bbb563eee9dafdcf3999bb8d7/README.md
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: play/org.telegram.messenger
distributions:
  - platform: android
    store: play
    id: org.telegram.messenger
    url: https://play.google.com/store/apps/details?id=org.telegram.messenger&hl=en_US&gl=US
id: org.telegram.messenger
name: Telegram for Android
kind: app
ecosystem: android-apps
vendor: Telegram FZ-LLC
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-pq
  since_version: null
  algorithm: Finite-field Diffie–Hellman
  note: Telegram documents classical Diffie–Hellman for MTProto client-to-server authorization. Its documented Secret Chats also use classical Diffie–Hellman.
  sources:
    - id: telegram-auth
      url: https://core.telegram.org/mtproto/auth_key
      title: MTProto Creating an Authorization Key
      published: null
      quote: This starts a round of Diffie-Hellman key exchanges.
      accessed: 2026-12-10
    - id: telegram-builds
      url: https://telegram.org/apps
      title: Telegram Applications
      published: null
      quote: Unigram, a client optimized for Windows
      accessed: 2026-12-10
    - id: telegram-secret
      url: https://core.telegram.org/api/end-to-end
      title: End-to-End Encryption, Secret Chats
      published: null
      quote: Keys are generated using the Diffie-Hellman protocol
      accessed: 2026-12-10
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Telegram documents classical Diffie–Hellman for MTProto client-to-server authorization.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://play.google.com/store/apps/details?id=org.telegram.messenger&hl=en_US&gl=US
priority: high
statements:
  - url: https://core.telegram.org/mtproto/auth_key
    title: MTProto Creating an Authorization Key
    published: null
    quote: This starts a round of Diffie-Hellman key exchanges.
    accessed: 2026-12-10
    kind: documentation
    publisher: Telegram
  - url: https://core.telegram.org/api/end-to-end
    title: End-to-End Encryption, Secret Chats
    published: null
    quote: Keys are generated using the Diffie-Hellman protocol
    accessed: 2026-12-10
    kind: documentation
    publisher: Telegram
statement_hosts:
  - core.telegram.org
---

Telegram documents classical Diffie–Hellman for MTProto client-to-server authorization.

## Official statements

- [MTProto Creating an Authorization Key](<https://core.telegram.org/mtproto/auth_key>) · read 2026-12-10
- [End-to-End Encryption, Secret Chats](<https://core.telegram.org/api/end-to-end>) · read 2026-12-10
