---
schema_version: 3
description: Brother iPrint&Scan sends print and scan jobs to supported Brother devices.
description_source: https://support.brother.com/g/s/hf/information/supportcenter/PromotionPage/en.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The publisher confirms the product and its use, and post-quantum capabilities are unverified.
aliases: []
registry: play/com.brother.mfc.brprint
distributions:
  - platform: android
    store: play
    id: com.brother.mfc.brprint
    url: https://play.google.com/store/apps/details?id=com.brother.mfc.brprint
id: com.brother.mfc.brprint
name: Brother iPrint&Scan for Android
kind: app
priority: high
ecosystem: android-apps
vendor: Brother Industries, Ltd.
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
summary: Brother iPrint&Scan sends print and scan jobs to supported Brother devices.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://support.brother.com/g/s/hf/information/supportcenter/PromotionPage/en.html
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

Brother iPrint&Scan sends print and scan jobs to supported Brother devices.
