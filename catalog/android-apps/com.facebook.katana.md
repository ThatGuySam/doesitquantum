---
schema_version: 3
description: "Facebook for Android lets people share links, photos and videos."
description_source: https://raw.githubusercontent.com/facebook/facebook-android-sdk/11f1ce2611678efbf88660f69cf95d0028680fbe/facebook-common/src/main/java/com/facebook/share/widget/ShareDialog.kt
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: play/com.facebook.katana
distributions:
  - platform: android
    store: play
    id: com.facebook.katana
    url: https://play.google.com/store/apps/details?id=com.facebook.katana&hl=en_US&gl=US
id: com.facebook.katana
name: Facebook for Android
kind: app
ecosystem: android-apps
vendor: Meta Platforms, Inc.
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
summary: Meta’s Android SDK offers both native and web sharing dialogs. Those choices leave the Facebook app’s own key exchange and signature support unverified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://play.google.com/store/apps/details?id=com.facebook.katana&hl=en_US&gl=US
priority: low
---

Meta’s Android SDK offers both native and web sharing dialogs. Those choices leave the Facebook app’s own key exchange and signature support unverified.
