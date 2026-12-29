---
schema_version: 3
description: "Messenger for Android lets people send messages and share content from other apps."
description_source: https://raw.githubusercontent.com/facebook/facebook-android-sdk/11f1ce2611678efbf88660f69cf95d0028680fbe/facebook-messenger/src/main/java/com/facebook/messenger/MessengerUtils.kt
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: play/com.facebook.orca
distributions:
  - platform: android
    store: play
    id: com.facebook.orca
    url: https://play.google.com/store/apps/details?id=com.facebook.orca&hl=en_US&gl=US
id: com.facebook.orca
name: Messenger
kind: app
ecosystem: android-apps
vendor: Meta Platforms, Inc.
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-pq
  since_version: null
  algorithm: Curve25519 ECDH
  note: Meta documents classical ECDH for Messenger message setup. Labyrinth 1.1 adds partial post-quantum confidentiality for encrypted backups.
  sources:
    - id: messenger-session
      url: https://engineering.fb.com/wp-content/uploads/2023/12/MessengerEnd-to-EndEncryptionOverview_12-6-2023.pdf
      title: Messenger End-to-End Encryption Overview
      published: 2023-12-06
      quote: an ephemeral Curve25519 key pair
      accessed: 2026-12-10
    - id: messenger-backup
      url: https://engineering.fb.com/wp-content/uploads/2026/05/Minos-Updates-2026-Encrypted-Backups-White-Paper.pdf
      title: The Labyrinth Encrypted Message Storage Protocol, pp. 47–48
      published: 2026-05-11
      quote: Labyrinth 1.1 uses a hybrid post-quantum public-key encryption scheme for MEK encryption, but it continues to use a classical PKE scheme for epoch entropy distribution.
      accessed: 2026-12-10
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Meta documents classical ECDH for Messenger message setup.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://play.google.com/store/apps/details?id=com.facebook.orca&hl=en_US&gl=US
priority: high
statements:
  - url: https://engineering.fb.com/wp-content/uploads/2026/05/Minos-Updates-2026-Encrypted-Backups-White-Paper.pdf
    title: The Labyrinth Encrypted Message Storage Protocol, pp. 47–48
    published: 2026-05-11
    quote: Labyrinth 1.1 uses a hybrid post-quantum public-key encryption scheme for MEK encryption, but it continues to use a classical PKE scheme for epoch entropy distribution.
    accessed: 2026-12-10
    kind: documentation
    publisher: Meta
  - url: https://engineering.fb.com/wp-content/uploads/2023/12/MessengerEnd-to-EndEncryptionOverview_12-6-2023.pdf
    title: Messenger End-to-End Encryption Overview
    published: 2023-12-06
    quote: an ephemeral Curve25519 key pair
    accessed: 2026-12-10
    kind: documentation
    publisher: Meta
statement_hosts:
  - engineering.fb.com
---

Meta documents classical ECDH for Messenger message setup.

## Official statements

- [The Labyrinth Encrypted Message Storage Protocol, pp. 47–48](<https://engineering.fb.com/wp-content/uploads/2026/05/Minos-Updates-2026-Encrypted-Backups-White-Paper.pdf>) · 2026-05-11
- [Messenger End-to-End Encryption Overview](<https://engineering.fb.com/wp-content/uploads/2023/12/MessengerEnd-to-EndEncryptionOverview_12-6-2023.pdf>) · 2023-12-06
