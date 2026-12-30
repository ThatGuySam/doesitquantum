---
schema_version: 3
description: Google Gemini is an AI assistant for conversation, planning and help with tasks such as writing code.
description_source: https://play.google.com/store/apps/details?id=com.google.android.apps.bard&hl=en_US&gl=US
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: play/com.google.android.apps.bard
distributions:
  - platform: android
    store: play
    id: com.google.android.apps.bard
    url: https://play.google.com/store/apps/details?id=com.google.android.apps.bard&hl=en_US&gl=US
id: com.google.android.apps.bard
name: Google Gemini for Android
kind: app
ecosystem: android-apps
vendor: Google LLC
parent: null
uses_public_key_crypto: indirect
key_exchange:
  algorithm: null
  note: First-party sources checked 2026-12-10. The build’s default post-quantum key exchange remains unverified. Google documents Conscrypt as the Android TLS provider. A first-party Android release that enables hybrid ML-KEM by default in Conscrypt was not established.
  since_version: null
  sources:
    - accessed: 2026-12-10
      id: google-traffic
      published: 2026-12-04
      quote: Google protects data in transit with post-quantum cryptography across the full journey for users and customers
      title: "Moving to post-quantum cryptography: How enterprises can prepare now"
      url: https://cloud.google.com/blog/products/identity-security/moving-to-post-quantum-cryptography-how-enterprises-can-prepare-now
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
summary: Google describes post-quantum protection for traffic in transit. The TLS provider and default key exchange used by Gemini for Android remain unverified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://play.google.com/store/apps/details?id=com.google.android.apps.bard&hl=en_US&gl=US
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

Google describes post-quantum protection for traffic in transit. The TLS provider and default key exchange used by Gemini for Android remain unverified.
