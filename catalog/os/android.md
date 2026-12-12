---
id: android
name: Android
kind: os
ecosystem: os
vendor: Google / AOSP
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: pq-opt-in
  since_version: 17 (android-17.0.0_r2)
  algorithm: X25519MLKEM768 or MLKEM1024
  note: AOSP Android 17 tag android-17.0.0_r2 Conscrypt overrides BoringSSL’s default groups with X25519, P-256, and P-384, and accepts X25519MLKEM768 or MLKEM1024 when named explicitly. This is the tagged platform TLS provider. The installed Mainline Conscrypt module and app-provided stacks may differ.
  sources:
    - url: https://android.googlesource.com/platform/external/conscrypt/+/refs/tags/android-17.0.0_r2/common/src/main/java/org/conscrypt/NativeSsl.java?format=TEXT
      title: AOSP Android 17 r2 — Conscrypt NativeSsl.java
      published: null
      accessed: 2026-12-11
      quote: toBoringSslGroups(new String[] {"X25519", "P-256", "P-384"});
    - url: https://android.googlesource.com/platform/external/conscrypt/+/refs/tags/android-17.0.0_r2/common/src/main/java/org/conscrypt/NativeSsl.java?format=TEXT
      title: AOSP Android 17 r2 — Conscrypt NativeSsl.java
      published: null
      accessed: 2026-12-11
      quote: 'case "X25519MLKEM768":'
    - url: https://source.android.com/docs/core/ota/modular-system/conscrypt
      title: Android Open Source Project — Conscrypt module
      published: null
      accessed: 2026-12-11
      quote: The Conscrypt module uses BoringSSL
signatures:
  status: not-pq
  since_version: null
  algorithm: RSA or ECDSA
  note: The default TLS signature-verification list in the Android 17 r2 BoringSSL source is limited to RSA and ECDSA. The library has separate ML-DSA signing code. The assessment covers the tagged platform TLS client’s default verification path. Installed Mainline module builds, app-specific TLS, and server credentials are outside this claim.
  sources:
    - url: https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-17.0.0_r2/src/ssl/extensions.cc?format=TEXT
      title: AOSP Android 17 r2 — BoringSSL TLS signature defaults
      published: null
      accessed: 2026-12-11
      quote: static const uint16_t kVerifySignatureAlgorithms[] = { // List our preferred algorithms first. SSL_SIGN_ECDSA_SECP256R1_SHA256,
    - url: https://source.android.com/docs/core/ota/modular-system/conscrypt
      title: Android Open Source Project — Conscrypt module
      published: null
      accessed: 2026-12-11
      quote: The Conscrypt module uses BoringSSL
summary: Android 17 r2’s stock Conscrypt defaults to classical groups. Applications can explicitly select X25519MLKEM768 or MLKEM1024. The installed module may differ.
last_verified: 2026-12-11
confidence: primary
headline_scope: tls
scope_sources:
  - url: https://source.android.com/docs/core/ota/modular-system/conscrypt
    title: Conscrypt | Android OS core topics | Android Open Source Project
    published: null
    accessed: 2026-12-03
    quote: The Conscrypt module uses BoringSSL
    id: key-exchange-1
  - url: https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-16.0.0_r1/src/ssl/extensions.cc?format=TEXT
    title: AOSP Android 16 initial release · src/ssl/extensions.cc
    published: null
    accessed: 2026-12-03
    quote: kDefaultGroups[] = { SSL_GROUP_X25519,
    id: key-exchange-2
  - url: https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-16.0.0_r1/src/ssl/extensions.cc?format=TEXT
    title: AOSP Android 16 initial release · src/ssl/extensions.cc
    published: null
    accessed: 2026-12-03
    quote: "case SSL_GROUP_X25519_MLKEM768:"
    id: key-exchange-3
  - id: search-key-exchange-1
    url: https://android.googlesource.com/platform/external/conscrypt/+/refs/tags/android-17.0.0_r2/common/src/main/java/org/conscrypt/NativeSsl.java?format=TEXT
    title: AOSP Android 17 r2 — Conscrypt NativeSsl.java
    published: null
    accessed: 2026-12-11
    quote: toBoringSslGroups(new String[] {"X25519", "P-256", "P-384"});
  - id: search-key-exchange-2
    url: https://android.googlesource.com/platform/external/conscrypt/+/refs/tags/android-17.0.0_r2/common/src/main/java/org/conscrypt/NativeSsl.java?format=TEXT
    title: AOSP Android 17 r2 — Conscrypt NativeSsl.java
    published: null
    accessed: 2026-12-11
    quote: 'case "X25519MLKEM768":'
  - id: search-key-exchange-3
    url: https://source.android.com/docs/core/ota/modular-system/conscrypt
    title: Android Open Source Project — Conscrypt module
    published: null
    accessed: 2026-12-11
    quote: The Conscrypt module uses BoringSSL
  - id: search-signatures-1
    url: https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-17.0.0_r2/src/ssl/extensions.cc?format=TEXT
    title: AOSP Android 17 r2 — BoringSSL TLS signature defaults
    published: null
    accessed: 2026-12-11
    quote: static const uint16_t kVerifySignatureAlgorithms[] = { // List our preferred algorithms first. SSL_SIGN_ECDSA_SECP256R1_SHA256,
  - id: search-signatures-2
    url: https://source.android.com/docs/core/ota/modular-system/conscrypt
    title: Android Open Source Project — Conscrypt module
    published: null
    accessed: 2026-12-11
    quote: The Conscrypt module uses BoringSSL
scopes:
  - id: tls
    label: Android Conscrypt TLS
    operation: tls
    plane: data
    applies_when: Android 17 r2’s stock Conscrypt defaults to classical groups. Applications can explicitly select X25519MLKEM768 or MLKEM1024. The installed module may differ.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - search-key-exchange-1
      - search-key-exchange-2
      - search-key-exchange-3
      - search-signatures-1
      - search-signatures-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: AOSP Android 17 tag android-17.0.0_r2 Conscrypt overrides BoringSSL’s default groups with X25519, P-256, and P-384, and accepts X25519MLKEM768 or MLKEM1024 when named explicitly. This is the tagged platform TLS provider. The installed Mainline Conscrypt module and app-provided stacks may differ.
        basis: primary
        since_version: 17 (android-17.0.0_r2)
        algorithm: X25519MLKEM768 or MLKEM1024
        source_refs:
          - search-key-exchange-1
          - search-key-exchange-2
          - search-key-exchange-3
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: AOSP Android 17 tag android-17.0.0_r2 Conscrypt overrides BoringSSL’s default groups with X25519, P-256, and P-384, and accepts X25519MLKEM768 or MLKEM1024 when named explicitly. This is the tagged platform TLS provider. The installed Mainline Conscrypt module and app-provided stacks may differ.
        basis: primary
        since_version: 17 (android-17.0.0_r2)
        algorithm: X25519MLKEM768 or MLKEM1024
        source_refs:
          - search-key-exchange-1
          - search-key-exchange-2
          - search-key-exchange-3
      - role: client
        capability: signatures
        status: not-pq
        note: The default TLS signature-verification list in the Android 17 r2 BoringSSL source is limited to RSA and ECDSA. The library has separate ML-DSA signing code. The assessment covers the tagged platform TLS client’s default verification path. Installed Mainline module builds, app-specific TLS, and server credentials are outside this claim.
        basis: primary
        since_version: null
        algorithm: RSA or ECDSA
        source_refs:
          - search-signatures-1
          - search-signatures-2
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
schema_version: 3
description: Android is an operating system for phones and other connected devices.
description_source: https://source.android.com/docs/setup/about
latest_known_version: "17"
latest_known_version_source: https://source.android.com/docs/setup/reference/build-numbers
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases:
  - os/android-14
  - os/android-15
  - os/android-16
versions:
  - version: "14"
    released: null
    source: https://source.android.com/docs/setup/reference/build-numbers
    key_exchange:
      status: needs-info
      since_version: null
      algorithm: null
      note: Android 14 initial BoringSSL source lists classical groups as defaults and implements a hybrid group separately. The installed Conscrypt module and application configuration determine which groups are offered.
      sources:
        - url: https://source.android.com/docs/core/ota/modular-system/conscrypt
          title: Conscrypt | Android OS core topics | Android Open Source Project
          published: null
          accessed: 2026-12-03
          quote: The Conscrypt module uses BoringSSL
        - url: https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-14.0.0_r1/src/ssl/extensions.cc?format=TEXT
          title: AOSP Android 14 initial release · src/ssl/extensions.cc
          published: null
          accessed: 2026-12-03
          quote: kDefaultGroups[] = { SSL_CURVE_X25519,
        - url: https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-14.0.0_r1/src/ssl/extensions.cc?format=TEXT
          title: AOSP Android 14 initial release · src/ssl/extensions.cc
          published: null
          accessed: 2026-12-03
          quote: "case SSL_CURVE_X25519KYBER768:"
    signatures:
      status: unknown
      since_version: null
      algorithm: null
      note: Default TLS certificate authentication for this OS release was not established.
      sources: []
    summary: Check the installed Conscrypt module and the TLS provider the application uses.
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
    headline_scope: tls
    scope_sources:
      - url: https://source.android.com/docs/core/ota/modular-system/conscrypt
        title: Conscrypt | Android OS core topics | Android Open Source Project
        published: null
        accessed: 2026-12-03
        quote: The Conscrypt module uses BoringSSL
        id: key-exchange-1
      - url: https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-14.0.0_r1/src/ssl/extensions.cc?format=TEXT
        title: AOSP Android 14 initial release · src/ssl/extensions.cc
        published: null
        accessed: 2026-12-03
        quote: kDefaultGroups[] = { SSL_CURVE_X25519,
        id: key-exchange-2
      - url: https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-14.0.0_r1/src/ssl/extensions.cc?format=TEXT
        title: AOSP Android 14 initial release · src/ssl/extensions.cc
        published: null
        accessed: 2026-12-03
        quote: "case SSL_CURVE_X25519KYBER768:"
        id: key-exchange-3
  - version: "15"
    released: null
    source: https://source.android.com/docs/setup/reference/build-numbers
    key_exchange:
      status: needs-info
      since_version: null
      algorithm: null
      note: Android 15 initial BoringSSL source lists classical groups as defaults and implements a hybrid group separately. The installed Conscrypt module and application configuration determine which groups are offered.
      sources:
        - url: https://source.android.com/docs/core/ota/modular-system/conscrypt
          title: Conscrypt | Android OS core topics | Android Open Source Project
          published: null
          accessed: 2026-12-03
          quote: The Conscrypt module uses BoringSSL
        - url: https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-15.0.0_r1/src/ssl/extensions.cc?format=TEXT
          title: AOSP Android 15 initial release · src/ssl/extensions.cc
          published: null
          accessed: 2026-12-03
          quote: kDefaultGroups[] = { SSL_GROUP_X25519,
        - url: https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-15.0.0_r1/src/ssl/extensions.cc?format=TEXT
          title: AOSP Android 15 initial release · src/ssl/extensions.cc
          published: null
          accessed: 2026-12-03
          quote: "case SSL_GROUP_X25519_KYBER768_DRAFT00:"
    signatures:
      status: unknown
      since_version: null
      algorithm: null
      note: Default TLS certificate authentication for this OS release was not established.
      sources: []
    summary: Check the installed Conscrypt module and the TLS provider the application uses.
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
    headline_scope: tls
    scope_sources:
      - url: https://source.android.com/docs/core/ota/modular-system/conscrypt
        title: Conscrypt | Android OS core topics | Android Open Source Project
        published: null
        accessed: 2026-12-03
        quote: The Conscrypt module uses BoringSSL
        id: key-exchange-1
      - url: https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-15.0.0_r1/src/ssl/extensions.cc?format=TEXT
        title: AOSP Android 15 initial release · src/ssl/extensions.cc
        published: null
        accessed: 2026-12-03
        quote: kDefaultGroups[] = { SSL_GROUP_X25519,
        id: key-exchange-2
      - url: https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-15.0.0_r1/src/ssl/extensions.cc?format=TEXT
        title: AOSP Android 15 initial release · src/ssl/extensions.cc
        published: null
        accessed: 2026-12-03
        quote: "case SSL_GROUP_X25519_KYBER768_DRAFT00:"
        id: key-exchange-3
  - version: "16"
    released: null
    source: https://source.android.com/docs/setup/reference/build-numbers
    key_exchange:
      status: needs-info
      since_version: null
      algorithm: null
      note: Android 16 initial BoringSSL source lists classical groups as defaults and implements a hybrid group separately. The installed Conscrypt module and application configuration determine which groups are offered.
      sources:
        - url: https://source.android.com/docs/core/ota/modular-system/conscrypt
          title: Conscrypt | Android OS core topics | Android Open Source Project
          published: null
          accessed: 2026-12-03
          quote: The Conscrypt module uses BoringSSL
        - url: https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-16.0.0_r1/src/ssl/extensions.cc?format=TEXT
          title: AOSP Android 16 initial release · src/ssl/extensions.cc
          published: null
          accessed: 2026-12-03
          quote: kDefaultGroups[] = { SSL_GROUP_X25519,
        - url: https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-16.0.0_r1/src/ssl/extensions.cc?format=TEXT
          title: AOSP Android 16 initial release · src/ssl/extensions.cc
          published: null
          accessed: 2026-12-03
          quote: "case SSL_GROUP_X25519_MLKEM768:"
    signatures:
      status: unknown
      since_version: null
      algorithm: null
      note: Default TLS certificate authentication for this OS release was not established.
      sources: []
    summary: Check the installed Conscrypt module and the TLS provider the application uses.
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
    headline_scope: tls
    scope_sources:
      - url: https://source.android.com/docs/core/ota/modular-system/conscrypt
        title: Conscrypt | Android OS core topics | Android Open Source Project
        published: null
        accessed: 2026-12-03
        quote: The Conscrypt module uses BoringSSL
        id: key-exchange-1
      - url: https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-16.0.0_r1/src/ssl/extensions.cc?format=TEXT
        title: AOSP Android 16 initial release · src/ssl/extensions.cc
        published: null
        accessed: 2026-12-03
        quote: kDefaultGroups[] = { SSL_GROUP_X25519,
        id: key-exchange-2
      - url: https://android.googlesource.com/platform/external/boringssl/+/refs/tags/android-16.0.0_r1/src/ssl/extensions.cc?format=TEXT
        title: AOSP Android 16 initial release · src/ssl/extensions.cc
        published: null
        accessed: 2026-12-03
        quote: "case SSL_GROUP_X25519_MLKEM768:"
        id: key-exchange-3
dependencies:
  - target: tool/conscrypt
    constraint: Android system TLS via the platform Conscrypt module
    basis: declared
    usage: possible
    phase: runtime
    source: https://source.android.com/docs/core/ota/modular-system/conscrypt
---

Android 17 r2’s stock Conscrypt defaults to classical groups. Applications can explicitly select X25519MLKEM768 or MLKEM1024. The installed module may differ.
