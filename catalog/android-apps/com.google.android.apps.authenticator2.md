---
schema_version: 3
description: "Google Authenticator generates verification codes for two-step sign-in on Android."
description_source: https://raw.githubusercontent.com/google/google-authenticator-android/6f65e99fcbc9bbefdc3317c008345db595052a2b/README.md
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: play/com.google.android.apps.authenticator2
distributions:
  - platform: android
    store: play
    id: com.google.android.apps.authenticator2
    url: https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2&hl=en_US&gl=US
id: com.google.android.apps.authenticator2
name: Google Authenticator for Android
kind: app
ecosystem: android-apps
vendor: Google LLC
parent: null
uses_public_key_crypto: indirect
key_exchange:
  algorithm: null
  note: ""
  since_version: null
  sources: []
  status: unknown
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Google identifies the public Android code as a fork of the proprietary Play Store app. The shipped app’s key exchange and signature algorithms remain unverified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2&hl=en_US&gl=US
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

Google identifies the public Android code as a fork of the proprietary Play Store app. The shipped app’s key exchange and signature algorithms remain unverified.
