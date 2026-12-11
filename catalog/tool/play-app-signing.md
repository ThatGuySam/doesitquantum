---
schema_version: 3
description: Play App Signing manages signing keys for Android apps distributed through Google Play.
description_source: https://support.google.com/googleplay/android-developer/answer/9842756?hl=en
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "play-app-signing"
name: "Google Play App Signing (new apps)"
kind: "software"
ecosystem: "tool"
vendor: "Google"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This listing covers the signature on the distributed APK. Verifying it requires the signing public keys, with no session key to exchange."
  sources:
    - url: "https://support.google.com/googleplay/android-developer/answer/9842756?hl=en"
      title: "Use Play App Signing"
      published: null
      accessed: "2026-12-03"
      quote: "Google uses this key to sign the final APKs delivered to users' devices."
signatures:
  status: "pq-default"
  since_version: "Android 17 (verification)"
  algorithm: "RSA-4096 + ML-DSA-65"
  note: "New apps using the default Google-generated keys receive APK Signature Scheme v3.2. Existing apps require an upgrade. Earlier Android versions verify the classical signature."
  sources:
    - url: "https://support.google.com/googleplay/android-developer/answer/9842756?hl=en"
      title: "Use Play App Signing"
      published: null
      accessed: "2026-12-03"
      quote: "automatically enrolled in quantum-ready, hybrid signing with Google-generated keys."
summary: "Google Play automatically signs new apps with a hybrid key. Android 17 and later verify the hybrid APK signature."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: code-signing
scope_sources:
  - url: https://support.google.com/googleplay/android-developer/answer/9842756?hl=en
    title: Use Play App Signing
    published: null
    accessed: '2026-12-03'
    quote: Google uses this key to sign the final APKs delivered to users' devices.
    id: key-exchange-1
  - url: https://support.google.com/googleplay/android-developer/answer/9842756?hl=en
    title: Use Play App Signing
    published: null
    accessed: '2026-12-03'
    quote: automatically enrolled in quantum-ready, hybrid signing with Google-generated keys.
    id: signatures-1
scopes:
  - id: code-signing
    label: Google Play managed APK signing
    operation: code-signing
    plane: update
    applies_when: New apps automatically enrolled with a Google-generated hybrid signing key. Earlier Android versions verify the classical signature.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: not-applicable
        note: This listing covers the signature on the distributed APK. Verifying it requires the signing public keys, with no session key to exchange.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: pq-default
        note: New apps using the default Google-generated keys receive APK Signature Scheme v3.2. Existing apps require an upgrade. Earlier Android versions verify the classical signature.
        basis: primary
        since_version: Android 17 (verification)
        algorithm: RSA-4096 + ML-DSA-65
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: standard/rsa
    constraint: Classical component of hybrid APK signatures. Legacy Android verification is a separate path.
    usage: possible
    basis: declared
    relationship: component
    scope: Classical component of hybrid APK signatures. Legacy Android verification is a separate path.
    source: https://support.google.com/googleplay/android-developer/answer/9842756?hl=en
---

Google Play automatically signs new apps with a hybrid key. Android 17 and later verify the hybrid APK signature.

In Play Console, open Protected with Play → Play Store distribution → Play app signing and inspect the app’s signing keys.
