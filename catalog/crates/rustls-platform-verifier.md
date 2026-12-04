---
schema_version: 3
description: Rustls-platform-verifier supports verifying TLS certificates in rustls with the operating system verifier.
description_source: https://crates.io/api/v1/crates/rustls-platform-verifier
latest_known_version: 0.7.1
latest_known_version_source: https://crates.io/api/v1/crates/rustls-platform-verifier
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: crates/rustls-platform-verifier
dependencies:
  - target: crates/android_logger
    constraint: ^0.15
    usage: possible
    source: https://crates.io/api/v1/crates/rustls-platform-verifier/0.7.1/dependencies
  - target: crates/base64
    constraint: ^0.22
    usage: possible
    source: https://crates.io/api/v1/crates/rustls-platform-verifier/0.7.1/dependencies
  - target: crates/core-foundation
    constraint: ^0.10
    usage: possible
    source: https://crates.io/api/v1/crates/rustls-platform-verifier/0.7.1/dependencies
  - target: crates/core-foundation-sys
    constraint: ^0.8
    usage: possible
    source: https://crates.io/api/v1/crates/rustls-platform-verifier/0.7.1/dependencies
  - target: crates/jni
    constraint: ^0.22
    usage: possible
    source: https://crates.io/api/v1/crates/rustls-platform-verifier/0.7.1/dependencies
  - target: crates/jni
    constraint: ^0.22.4
    usage: possible
    source: https://crates.io/api/v1/crates/rustls-platform-verifier/0.7.1/dependencies
  - target: crates/log
    constraint: ^0.4
    usage: runtime
    source: https://crates.io/api/v1/crates/rustls-platform-verifier/0.7.1/dependencies
  - target: crates/once_cell
    constraint: ^1.9
    usage: possible
    source: https://crates.io/api/v1/crates/rustls-platform-verifier/0.7.1/dependencies
  - target: crates/rustls
    constraint: ^0.23.27
    usage: runtime
    source: https://crates.io/api/v1/crates/rustls-platform-verifier/0.7.1/dependencies
  - target: crates/rustls-native-certs
    constraint: ^0.8
    usage: possible
    source: https://crates.io/api/v1/crates/rustls-platform-verifier/0.7.1/dependencies
  - target: crates/rustls-platform-verifier-android
    constraint: ^0.2.0
    usage: possible
    source: https://crates.io/api/v1/crates/rustls-platform-verifier/0.7.1/dependencies
  - target: crates/rustls-webpki
    constraint: ^0.103
    usage: possible
    source: https://crates.io/api/v1/crates/rustls-platform-verifier/0.7.1/dependencies
  - target: crates/security-framework
    constraint: ^3.5.0
    usage: possible
    source: https://crates.io/api/v1/crates/rustls-platform-verifier/0.7.1/dependencies
  - target: crates/security-framework-sys
    constraint: ^2.15
    usage: possible
    source: https://crates.io/api/v1/crates/rustls-platform-verifier/0.7.1/dependencies
  - target: crates/webpki-root-certs
    constraint: ^1
    usage: possible
    source: https://crates.io/api/v1/crates/rustls-platform-verifier/0.7.1/dependencies
  - target: crates/windows-sys
    constraint: ">=0.52.0, <0.62.0"
    usage: possible
    source: https://crates.io/api/v1/crates/rustls-platform-verifier/0.7.1/dependencies
id: "rustls-platform-verifier"
name: "rustls-platform-verifier"
kind: "package"
ecosystem: "crates"
vendor: "rustls"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/rustls-platform-verifier"
      title: "crates.io publisher metadata for rustls-platform-verifier"
      published: null
      accessed: "2026-12-03"
      quote: "rustls-platform-verifier supports verifying TLS certificates in rustls with the operating system verifier"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from platform certificate verifier or webpki depending on target."
  sources:
    - url: "https://crates.io/api/v1/crates/rustls-platform-verifier"
      title: "crates.io publisher metadata for rustls-platform-verifier"
      published: null
      accessed: "2026-12-03"
      quote: "rustls-platform-verifier supports verifying TLS certificates in rustls with the operating system verifier"
summary: "Check platform certificate verifier or webpki depending on target for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: certificate-signing
scope_sources:
  - url: https://crates.io/api/v1/crates/rustls-platform-verifier
    title: crates.io publisher metadata for rustls-platform-verifier
    published: null
    accessed: '2026-12-03'
    quote: rustls-platform-verifier supports verifying TLS certificates in rustls with the operating system verifier
    id: key-exchange-1
  - url: https://crates.io/api/v1/crates/rustls-platform-verifier
    title: crates.io publisher metadata for rustls-platform-verifier
    published: null
    accessed: '2026-12-03'
    quote: rustls-platform-verifier supports verifying TLS certificates in rustls with the operating system verifier
    id: signatures-1
  - id: registry-1
    url: https://index.crates.io/ru/st/rustls-platform-verifier
    title: rustls-platform-verifier 0.7.1 registry dependency declaration
    quote: '"name":"webpki","req":"^0.103"'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: certificate-signing
    label: TLS peer certificate verification
    operation: certificate-signing
    plane: data
    applies_when: Check platform certificate verifier or webpki depending on target for the effective algorithms.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: signatures
        group: rustls-webpki
        target: crates/rustls-webpki
        version_constraint: ^0.103
        applies_when: Check platform certificate verifier or webpki depending on target for the effective algorithms.
        feature: WebPKI verification path
        source_refs:
          - registry-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 0.7.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Check platform certificate verifier or webpki depending on target for the effective algorithms.
