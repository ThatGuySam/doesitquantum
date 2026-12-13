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
registry: play/com.onedebit.chime
distributions:
  - platform: android
    store: play
    id: com.onedebit.chime
    url: https://play.google.com/store/apps/details?id=com.onedebit.chime&hl=en_US&gl=US
id: com.onedebit.chime
name: Chime – Fee-Free Banking
kind: app
ecosystem: android-apps
vendor: Chime
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-pq
  since_version: null
  algorithm: null
  note: "Inferred from Android Conscrypt. AOSP android-17.0.0_r2 initializes TLS with X25519, P-256 and P-384, and recognizes X25519MLKEM768 only as an explicit choice. Version 5.356.0 was opened on 2026-12-13 (a mirror copy; the signature was not verified). It uses OkHttp 5.3.2 with no bundled TLS library for HTTPS. Its bundled video-calling libraries contain BoringSSL with the superseded X25519Kyber768Draft00 identifier but not X25519MLKEM768, and nothing shows it is enabled. No connection was observed."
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
summary: "The shipped app bundles no TLS library for HTTPS, so the status follows Android’s system TLS default. This is an inference from the package contents, not an observed connection."
last_verified: 2026-12-13
confidence: unverified
upstream_url: https://play.google.com/store/apps/details?id=com.onedebit.chime&hl=en_US&gl=US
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

The shipped app bundles no TLS library for HTTPS, so the status follows Android’s system TLS default. This is an inference from the package contents, not an observed connection.
