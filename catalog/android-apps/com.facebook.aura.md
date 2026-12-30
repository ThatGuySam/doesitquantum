---
schema_version: 3
description: Muse from Meta is an AI assistant for managing email, scheduling reminders and making reservations.
description_source: https://play.google.com/store/apps/details?id=com.facebook.aura&hl=en_US&gl=US
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: play/com.facebook.aura
distributions:
  - platform: android
    store: play
    id: com.facebook.aura
    url: https://play.google.com/store/apps/details?id=com.facebook.aura&hl=en_US&gl=US
id: com.facebook.aura
name: Muse from Meta for Android
kind: app
ecosystem: android-apps
vendor: Meta Platforms, Inc.
parent: null
uses_public_key_crypto: indirect
key_exchange:
  algorithm: null
  note: Meta reports internal post-quantum deployment. The Muse client-to-service key exchange remains unverified. Google documents Conscrypt as the Android TLS provider. A first-party Android release that enables hybrid ML-KEM by default in Conscrypt was not established.
  since_version: null
  sources:
    - accessed: 2026-12-10
      id: meta-2024
      published: 2024-05-22
      quote: For our deployment, we have chosen Kyber with X25519 in a hybrid setting.
      title: Post-quantum readiness for TLS at Meta
      url: https://engineering.fb.com/2024/05/22/security/post-quantum-readiness-tls-pqr-meta/
    - accessed: 2026-12-10
      id: meta-2026
      published: 2026-04-16
      quote: we have already begun deploying and rolling out post-quantum encryption across our internal infrastructure
      title: Post-Quantum Cryptography Migration at Meta
      url: https://engineering.fb.com/2026/04/16/security/post-quantum-cryptography-migration-at-meta-framework-lessons-and-takeaways/
    - accessed: 2026-12-10
      id: android-conscrypt
      published: null
      quote: provide the Android TLS implementation
      title: Conscrypt Android module
      url: https://source.android.com/docs/core/ota/modular-system/conscrypt?hl=en
  status: unknown
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Meta reports internal post-quantum deployment.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://play.google.com/store/apps/details?id=com.facebook.aura&hl=en_US&gl=US
priority: high
dependencies:
  - target: tool/conscrypt
    constraint: Possible outbound TLS when the app uses the Android system provider. App transport, Android release and module configuration vary.
    basis: inferred
    usage: possible
    phase: runtime
    source: https://github.com/google/conscrypt
    relationship: context
    scope: Android platform JSSE provider. The app's selected transport is unverified.
---

Meta reports internal post-quantum deployment.
