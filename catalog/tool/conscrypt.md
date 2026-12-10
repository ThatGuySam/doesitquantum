---
schema_version: 3
description: Conscrypt uses a platform build of BoringSSL to provide Android system TLS.
description_source: https://source.android.com/docs/core/ota/modular-system/conscrypt
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: Conscrypt uses a platform build of BoringSSL to provide Android system TLS.
aliases: []
id: conscrypt
name: Android Conscrypt
kind: software
ecosystem: tool
vendor: Google
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: X25519, ECDH
  note: AOSP android-17.0.0_r2 initializes TLS with X25519, P-256 and P-384. The same source recognizes X25519MLKEM768 and MLKEM1024 as explicit group choices.
  since_version: null
  sources:
    - url: https://android.googlesource.com/platform/external/conscrypt/+/refs/tags/android-17.0.0_r2/common/src/main/java/org/conscrypt/NativeSsl.java?format=TEXT
      title: AOSP Android 17 Conscrypt default TLS groups
      published: null
      accessed: 2026-12-10
      quote: toBoringSslGroups(new String[] {"X25519", "P-256", "P-384"});
    - url: https://android.googlesource.com/platform/external/conscrypt/+/refs/tags/android-17.0.0_r2/common/src/main/java/org/conscrypt/NativeSsl.java?format=TEXT
      title: AOSP Android 17 Conscrypt hybrid TLS group
      published: null
      accessed: 2026-12-10
      quote: 'case "X25519MLKEM768":'
    - url: https://android.googlesource.com/platform/external/conscrypt/+/refs/tags/android-17.0.0_r2/common/src/main/java/org/conscrypt/NativeSsl.java?format=TEXT
      title: AOSP Android 17 Conscrypt ML-KEM-1024 group
      published: null
      accessed: 2026-12-10
      quote: 'case "MLKEM1024":'
signatures:
  status: not-pq
  algorithm: RSA, ECDSA
  note: Default peer-signature verification in the BoringSSL source from AOSP android-17.0.0_r2 enables ECDSA and RSA. The signing capabilities and custom verification lists can differ.
  since_version: null
  sources:
    - url: https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-17.0.0_r2/src/ssl/extensions.cc?format=TEXT
      title: AOSP Android 17 BoringSSL default TLS verification list
      published: null
      accessed: 2026-12-10
      quote: kVerifySignatureAlgorithms[] =
    - url: https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-17.0.0_r2/src/ssl/extensions.cc?format=TEXT
      title: AOSP Android 17 BoringSSL RSA-PSS signature scheme
      published: null
      accessed: 2026-12-10
      quote: SSL_SIGN_RSA_PSS_RSAE_SHA256
summary: Conscrypt uses a platform build of BoringSSL to provide Android system TLS.
last_verified: 2026-12-10
confidence: primary
---

Conscrypt uses a platform build of BoringSSL to provide Android system TLS.
