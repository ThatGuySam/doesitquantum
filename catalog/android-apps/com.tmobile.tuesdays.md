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
registry: play/com.tmobile.tuesdays
distributions:
  - platform: android
    store: play
    id: com.tmobile.tuesdays
    url: https://play.google.com/store/apps/details?id=com.tmobile.tuesdays&hl=en_US&gl=US
id: com.tmobile.tuesdays
name: T-Life for Android
kind: app
ecosystem: android-apps
vendor: T-Mobile USA
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: T-Mobile’s cybersecurity report describes preparation for post-quantum standards. T-Life network behavior is unverified. Google documents Conscrypt as the Android TLS provider. A first-party Android release that enables hybrid ML-KEM by default in Conscrypt was not established.
  sources:
    - id: t-mobile-roadmap
      url: https://www.t-mobile.com/news/_admin/uploads/2026/11/Advancing-Cybersecurity-at-TMobile.pdf#page=14
      title: Advancing Cybersecurity at T-Mobile, p. 14
      published: 2026-11-02
      quote: preparation for post-quantum encryption standards designed to withstand future advances in computing
      accessed: 2026-12-10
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
summary: T-Mobile’s cybersecurity report describes preparation for post-quantum standards.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://play.google.com/store/apps/details?id=com.tmobile.tuesdays&hl=en_US&gl=US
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

T-Mobile’s cybersecurity report describes preparation for post-quantum standards.
