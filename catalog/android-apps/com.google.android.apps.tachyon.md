---
schema_version: 3
description: Google Meet provides video meetings and calls.
description_source: https://support.google.com/meet/answer/12387350
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The publisher confirms the product and its use, and post-quantum capabilities are unverified.
aliases: []
registry: play/com.google.android.apps.tachyon
distributions:
  - platform: android
    store: play
    id: com.google.android.apps.tachyon
    url: https://play.google.com/store/apps/details?id=com.google.android.apps.tachyon
id: com.google.android.apps.tachyon
name: Google Meet for Android
kind: app
priority: high
ecosystem: android-apps
vendor: Google LLC
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Google Meet provides video meetings and calls.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://support.google.com/meet/answer/12387350
dependencies:
  - target: tool/conscrypt
    constraint: Possible outbound TLS when the app uses the Android system provider. App transport, Android release and module configuration vary.
    basis: inferred
    usage: possible
    phase: runtime
    source: https://github.com/google/conscrypt
    relationship: context
    scope: Possible Android JSSE signaling provider. Meeting media uses DTLS/SRTP.
  - target: protocol/webrtc-dtls-srtp
    usage: possible
    phase: runtime
    basis: inferred
    constraint: Default Google Meet for Android meeting media, bound to the WebRTC DTLS-SRTP baseline.
    source: https://support.google.com/meet/answer/9852160?hl=en-GB
---

Google Meet provides video meetings and calls.
