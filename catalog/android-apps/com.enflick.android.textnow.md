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
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: play/com.enflick.android.TextNow
distributions:
  - platform: android
    store: play
    id: com.enflick.android.TextNow
    url: https://play.google.com/store/apps/details?id=com.enflick.android.TextNow&hl=en_US&gl=US
id: com.enflick.android.textnow
name: "TextNow: Call + Text Unlimited"
kind: app
ecosystem: android-apps
vendor: TextNow, Inc.
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: First-party sources checked 2026-12-10. The build’s default post-quantum key exchange remains unverified. Google documents Conscrypt as the Android TLS provider. A first-party Android release that enables hybrid ML-KEM by default in Conscrypt was not established.
  sources:
    - id: android-conscrypt
      url: https://source.android.com/docs/core/ota/modular-system/conscrypt?hl=en
      title: Conscrypt Android module
      published: null
      quote: provide the Android TLS implementation
      accessed: 2026-12-10
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: First-party sources checked 2026-12-10.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://play.google.com/store/apps/details?id=com.enflick.android.TextNow&hl=en_US&gl=US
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

First-party sources checked 2026-12-10.
