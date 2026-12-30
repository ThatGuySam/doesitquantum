---
schema_version: 3
description: T-Life lets T-Mobile customers manage accounts and devices, compare plans and access benefits.
description_source: https://play.google.com/store/apps/details?id=com.tmobile.tuesdays&hl=en_US&gl=US
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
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
  status: not-pq
  since_version: null
  algorithm: null
  note: Inferred from Android Conscrypt. AOSP android-17.0.0_r2 initializes TLS with X25519, P-256 and P-384. The same source recognizes X25519MLKEM768 and MLKEM1024 as explicit group choices. Applies to outbound TLS when the app uses the android system provider. Vendor evidence will replace this.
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
    - url: https://android.googlesource.com/platform/external/conscrypt/+/refs/tags/android-17.0.0_r2/common/src/main/java/org/conscrypt/NativeSsl.java?format=TEXT
      title: AOSP Android 17 Conscrypt default TLS groups
      published: null
      accessed: 2026-12-10
      quote: toBoringSslGroups(new String[] {"X25519", "P-256", "P-384"});
  inference:
    basis: inferred-from-dependency
    confidence: inferred
    replaceable: true
    target: tool/conscrypt
    supplier: Android Conscrypt
    scope: outbound TLS when the app uses the android system provider
    binding: AOSP Android 17 Conscrypt default TLS groups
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
