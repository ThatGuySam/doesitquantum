---
schema_version: 3
description: null
description_source: null
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: play/com.konylabs.capitalone
distributions:
  - platform: android
    store: play
    id: com.konylabs.capitalone
    url: https://play.google.com/store/apps/details?id=com.konylabs.capitalone&hl=en_US&gl=US
id: com.konylabs.capitalone
name: Capital One Mobile for Android
kind: app
ecosystem: android-apps
vendor: Capital One Services, LLC
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-pq
  since_version: null
  algorithm: null
  note: "Inferred from Android Conscrypt. AOSP android-17.0.0_r2 initializes TLS with X25519, P-256 and P-384, and recognizes X25519MLKEM768 only as an explicit choice. Version 6.58.17 was opened on 2026-12-13 (a mirror copy; the signature was not verified). It bundles OkHttp 4.12.0 with no visible TLS library and no post-quantum identifiers. The app is obfuscated and one native file is encrypted, so a hidden crypto component cannot be ruled out. No connection was observed."
  sources:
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
summary: "No TLS library is visible in the shipped app, so the status follows Android’s system TLS default. Parts of the app could not be read, and no connection was observed."
last_verified: 2026-12-13
confidence: unverified
upstream_url: https://play.google.com/store/apps/details?id=com.konylabs.capitalone&hl=en_US&gl=US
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

No TLS library is visible in the shipped app, so the status follows Android’s system TLS default. Parts of the app could not be read, and no connection was observed.
