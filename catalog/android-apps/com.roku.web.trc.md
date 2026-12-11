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
registry: play/com.roku.web.trc
distributions:
  - platform: android
    store: play
    id: com.roku.web.trc
    url: https://play.google.com/store/apps/details?id=com.roku.web.trc&hl=en_US&gl=US
id: com.roku.web.trc
name: Roku App (Official)
kind: app
ecosystem: android-apps
vendor: Roku, Inc. & its affiliates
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
summary: Not reviewed yet.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://play.google.com/store/apps/details?id=com.roku.web.trc&hl=en_US&gl=US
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

Not reviewed yet.
