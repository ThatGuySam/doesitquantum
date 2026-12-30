---
schema_version: 3
description: Rustls-platform-verifier supports verifying TLS certificates in rustls with the operating system verifier.
description_source: https://crates.io/api/v1/crates/rustls-platform-verifier
latest_known_version: 0.7.1
latest_known_version_source: https://crates.io/api/v1/crates/rustls-platform-verifier
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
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
    source: https://index.crates.io/ru/st/rustls-platform-verifier
    basis: declared
    phase: runtime
  - target: crates/base64
    constraint: ^0.22
    usage: possible
    source: https://index.crates.io/ru/st/rustls-platform-verifier
    basis: declared
    phase: runtime
  - target: crates/core-foundation
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/ru/st/rustls-platform-verifier
    basis: declared
    phase: runtime
  - target: crates/core-foundation-sys
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/ru/st/rustls-platform-verifier
    basis: declared
    phase: runtime
  - target: crates/jni
    constraint: ^0.22
    usage: possible
    source: https://index.crates.io/ru/st/rustls-platform-verifier
    basis: declared
    phase: runtime
  - target: crates/jni
    constraint: ^0.22.4
    usage: possible
    source: https://index.crates.io/ru/st/rustls-platform-verifier
    basis: declared
    phase: runtime
  - target: crates/log
    constraint: ^0.4
    usage: runtime
    source: https://index.crates.io/ru/st/rustls-platform-verifier
    basis: declared
    phase: runtime
  - target: crates/once_cell
    constraint: ^1.9
    usage: possible
    source: https://index.crates.io/ru/st/rustls-platform-verifier
    basis: declared
    phase: runtime
  - target: crates/rustls
    constraint: ^0.23
    usage: possible
    source: https://index.crates.io/ru/st/rustls-platform-verifier
    basis: declared
    phase: build
  - target: crates/rustls
    constraint: ^0.23.27
    usage: runtime
    source: https://index.crates.io/ru/st/rustls-platform-verifier
    basis: declared
    phase: runtime
  - target: crates/rustls-native-certs
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/ru/st/rustls-platform-verifier
    basis: declared
    phase: runtime
  - target: crates/rustls-platform-verifier-android
    constraint: ^0.2.0
    usage: possible
    source: https://index.crates.io/ru/st/rustls-platform-verifier
    basis: declared
    phase: runtime
  - target: crates/rustls-webpki
    constraint: ^0.103
    usage: possible
    source: https://index.crates.io/ru/st/rustls-platform-verifier
    basis: declared
    phase: runtime
  - target: crates/security-framework
    constraint: ^3.5.0
    usage: possible
    source: https://index.crates.io/ru/st/rustls-platform-verifier
    basis: declared
    phase: runtime
  - target: crates/security-framework-sys
    constraint: ^2.15
    usage: possible
    source: https://index.crates.io/ru/st/rustls-platform-verifier
    basis: declared
    phase: runtime
  - target: crates/webpki-root-certs
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ru/st/rustls-platform-verifier
    basis: declared
    phase: build
  - target: crates/webpki-root-certs
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ru/st/rustls-platform-verifier
    basis: declared
    phase: runtime
  - target: crates/windows-sys
    constraint: ">=0.52.0, <0.62.0"
    usage: possible
    source: https://index.crates.io/ru/st/rustls-platform-verifier
    basis: declared
    phase: runtime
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
  status: pq-opt-in
  since_version: null
  algorithm: ML-DSA
  note: On Linux, use the WebPKI path with Rustls 0.23.44 or a later 0.23 AWS-LC provider and supply the ML-DSA server chain's private trust root. The platform-backed verifiers on other targets have separate capabilities.
  sources:
    - id: search-20261210-signatures-1
      url: https://docs.rs/rustls-platform-verifier/0.7.1/rustls_platform_verifier/
      title: docs.rs · 0.7.1/rustls_platform_verifier
      published: null
      accessed: 2026-12-11
      quote: webpki and/or rustls-native-certs is used instead.
    - id: search-20261210-signatures-2
      url: https://docs.rs/crate/rustls-platform-verifier/0.7.1/source/src/verification/others.rs
      title: docs.rs · verification/others.rs
      published: null
      accessed: 2026-12-11
      quote: pub fn new_with_extra_roots(
    - id: search-20261210-signatures-3
      url: https://docs.rs/crate/rustls-platform-verifier/0.7.1/source/src/verification/others.rs
      title: docs.rs · verification/others.rs
      published: null
      accessed: 2026-12-11
      quote: WebPkiServerVerifier::builder_with_provider(root_store.into(), crypto_provider)
    - id: search-20261210-signatures-4
      url: https://github.com/rustls/rustls/releases/tag/v/0.23.44
      title: github.com · v/0.23.44
      published: null
      accessed: 2026-12-11
      quote: Support for post-quantum secure ML-DSA certificates is now enabled by default in the aws-lc-rs crypto provider.
  requires:
    - private-pki
    - client-upgrade-config
summary: On Linux, rustls-platform-verifier can verify ML-DSA certificates through WebPKI with Rustls 0.23.44+ in the 0.23 line and AWS-LC when supplied with the chain’s private trust root. Other platforms can use different verifiers.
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
    applies_when: On Linux, rustls-platform-verifier can verify ML-DSA certificates through WebPKI with Rustls 0.23.44+ in the 0.23 line and AWS-LC when supplied with the chain’s private trust root. Other platforms can use different verifiers.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: On Linux, use the WebPKI path with Rustls 0.23.44 or a later 0.23 AWS-LC provider and supply the ML-DSA server chain's private trust root. The platform-backed verifiers on other targets have separate capabilities.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - search-20261210-signatures-1
          - search-20261210-signatures-2
          - search-20261210-signatures-3
          - search-20261210-signatures-4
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

On Linux, rustls-platform-verifier can verify ML-DSA certificates through WebPKI with Rustls 0.23.44+ in the 0.23 line and AWS-LC when supplied with the chain’s private trust root. Other platforms can use different verifiers.
