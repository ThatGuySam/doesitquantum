---
schema_version: 2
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
headline_scope: tls
scope_sources:
  - url: https://source.android.com/docs/core/ota/modular-system/conscrypt
    title: Conscrypt | Android OS core topics | Android Open Source Project
    published: null
    accessed: '2026-12-03'
    quote: The Conscrypt module uses BoringSSL
    id: key-exchange-1
  - url: https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-15.0.0_r1/src/ssl/extensions.cc?format=TEXT
    title: AOSP Android 15 initial release · src/ssl/extensions.cc
    published: null
    accessed: '2026-12-03'
    quote: kDefaultGroups[] = { SSL_GROUP_X25519,
    id: key-exchange-2
  - url: https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-15.0.0_r1/src/ssl/extensions.cc?format=TEXT
    title: AOSP Android 15 initial release · src/ssl/extensions.cc
    published: null
    accessed: '2026-12-03'
    quote: 'case SSL_GROUP_X25519_KYBER768_DRAFT00:'
    id: key-exchange-3
scopes:
  - id: tls
    label: Android Conscrypt TLS
    operation: tls
    plane: data
    applies_when: Check the installed Conscrypt module and the TLS provider the application uses.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: Conscrypt uses BoringSSL. The pinned source is insufficient to establish group defaults for every installed Conscrypt build or application.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
      - role: server
        capability: key_exchange
        status: needs-info
        note: Conscrypt uses BoringSSL. The pinned source is insufficient to establish group defaults for every installed Conscrypt build or application.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: boringssl
        target: tool/boringssl
        version_constraint: BoringSSL revision in the installed Conscrypt module
        applies_when: Check the installed Conscrypt module and the TLS provider the application uses.
        feature: Conscrypt TLS provider
        source_refs:
          - key-exchange-1
          - key-exchange-2
        selection: selected
        evaluation:
          status: unresolved
          note: The shipped module and application must select the documented provider and compatible groups.
---

Check the installed Conscrypt module and the TLS provider the application uses.
