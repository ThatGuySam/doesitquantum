---
schema_version: 1
id: "android-15"
name: "Android 15"
kind: "os"
ecosystem: "os"
vendor: "Google / AOSP"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "needs-info"
  since_version: null
  algorithm: null
  note: "Android 15 initial BoringSSL source lists classical groups as defaults and implements a hybrid group separately. The installed Conscrypt module and application configuration determine which groups are offered."
  sources:
    - url: "https://source.android.com/docs/core/ota/modular-system/conscrypt"
      title: "Conscrypt | Android OS core topics | Android Open Source Project"
      published: null
      accessed: "2026-12-03"
      quote: "The Conscrypt module uses BoringSSL"
    - url: "https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-15.0.0_r1/src/ssl/extensions.cc?format=TEXT"
      title: "AOSP Android 15 initial release · src/ssl/extensions.cc"
      published: null
      accessed: "2026-12-03"
      quote: "kDefaultGroups[] = { SSL_GROUP_X25519,"
    - url: "https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-15.0.0_r1/src/ssl/extensions.cc?format=TEXT"
      title: "AOSP Android 15 initial release · src/ssl/extensions.cc"
      published: null
      accessed: "2026-12-03"
      quote: "case SSL_GROUP_X25519_KYBER768_DRAFT00:"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Default TLS certificate authentication for this OS release was not established."
  sources: []
summary: "Check the installed Conscrypt module and the TLS provider the application uses."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the installed Conscrypt module and the TLS provider the application uses.
