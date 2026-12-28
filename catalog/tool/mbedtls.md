---
schema_version: 3
description: Mbed TLS provides cryptography and TLS libraries for embedded software.
description_source: https://github.com/Mbed-TLS/mbedtls
latest_known_version: mbedtls-4.3.0
latest_known_version_source: https://api.github.com/repos/Mbed-TLS/mbedtls/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "mbedtls"
name: "Mbed TLS"
kind: "software"
ecosystem: "tool"
vendor: "Mbed TLS Project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: not-pq
  since_version: null
  algorithm: Classical ECDHE or FFDHE
  note: The tagged Mbed TLS 4.3.0 TLS implementation builds its default group list from classical ECC and FFDHE groups. Its TLS group identifiers and group mappings do not implement an ML-KEM group. This assesses stock TLS builds and excludes application use of other PSA implementations.
  sources:
    - url: https://raw.githubusercontent.com/Mbed-TLS/mbedtls/mbedtls-4.3.0/library/ssl_tls.c
      title: Mbed TLS 4.3.0 TLS group implementation
      published: null
      accessed: 2026-12-11
      quote: static const uint16_t ssl_preset_default_groups[] = {
    - url: https://raw.githubusercontent.com/Mbed-TLS/mbedtls/mbedtls-4.3.0/include/mbedtls/ssl.h
      title: Mbed TLS 4.3.0 TLS group definitions
      published: null
      accessed: 2026-12-11
      quote: MBEDTLS_SSL_IANA_TLS_GROUP_X25519        0x001D
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "3.3.0"
  algorithm: "LMS"
  note: "LMS verifies assets such as firmware. TF-PSA-Crypto 1.3.0 in Mbed TLS 4.3.0 documents experimental ML-DSA-87 in the driver layer. Its release notes say applications cannot access ML-DSA."
  sources:
    - url: "https://raw.githubusercontent.com/Mbed-TLS/mbedtls/mbedtls-4.1.0/ChangeLog"
      title: "raw.githubusercontent.com/Mbed-TLS/mbedtls/mbedtls-4.1.0/ChangeLog"
      published: null
      accessed: "2026-12-03"
      quote: "Signature verification is production-ready, but generation is for testing purposes only."
    - url: "https://raw.githubusercontent.com/Mbed-TLS/TF-PSA-Crypto/tf-psa-crypto-1.3.0/include/mbedtls/lms.h"
      title: "TF-PSA-Crypto 1.3.0 LMS verification API"
      published: null
      accessed: "2026-12-28"
      quote: "int mbedtls_lms_verify(const mbedtls_lms_public_t *ctx,"
summary: Stock Mbed TLS 4.3.0 uses classical TLS key exchange. Optional LMS signatures verify firmware. They do not provide post-quantum TLS certificate authentication.
last_verified: 2026-12-11
confidence: "primary"
statement_hosts:
  - "raw.githubusercontent.com/mbed-tls"
statements:
  - url: "https://raw.githubusercontent.com/Mbed-TLS/TF-PSA-Crypto/1161f3fc92b07e4d9f88a80ea735891de20308a7/ChangeLog"
    title: "TF-PSA-Crypto 1.3.0 changelog for Mbed TLS 4.3.0"
    published: "2026-11-16"
    accessed: "2026-12-06"
    quote: "ML-DSA is not yet exposed to applications."
    publisher: "Mbed TLS"
    kind: "release-notes"
  - url: "https://raw.githubusercontent.com/Mbed-TLS/mbedtls/mbedtls-4.1.0/ChangeLog"
    title: "Mbed TLS 4.1.0 changelog: LMS signatures"
    published: "2026-03-31"
    accessed: "2026-12-03"
    quote: "Signature verification is production-ready, but generation is for testing purposes only."
    publisher: "Mbed TLS"
    kind: "release-notes"
headline_scope: stock-tls
scope_sources:
  - url: https://raw.githubusercontent.com/Mbed-TLS/mbedtls/mbedtls-4.1.0/ChangeLog
    title: raw.githubusercontent.com/Mbed-TLS/mbedtls/mbedtls-4.1.0/ChangeLog
    published: null
    accessed: 2026-12-03
    quote: Signature verification is production-ready, but generation is for testing purposes only.
    id: signatures-1
  - id: search-key-exchange-1
    url: https://raw.githubusercontent.com/Mbed-TLS/mbedtls/mbedtls-4.3.0/library/ssl_tls.c
    title: Mbed TLS 4.3.0 TLS group implementation
    published: null
    accessed: 2026-12-11
    quote: static const uint16_t ssl_preset_default_groups[] = {
  - id: search-key-exchange-2
    url: https://raw.githubusercontent.com/Mbed-TLS/mbedtls/mbedtls-4.3.0/include/mbedtls/ssl.h
    title: Mbed TLS 4.3.0 TLS group definitions
    published: null
    accessed: 2026-12-11
    quote: MBEDTLS_SSL_IANA_TLS_GROUP_X25519        0x001D
scopes:
  - id: code-signing
    label: Mbed TLS LMS firmware verification
    operation: code-signing
    plane: update
    applies_when: The optional production LMS verification path. TLS certificate authentication is separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: LMS verifies assets such as firmware. TF-PSA-Crypto 1.3.0 in Mbed TLS 4.3.0 documents experimental ML-DSA-87 in the driver layer. Its release notes say applications cannot access ML-DSA.
        basis: primary
        since_version: 3.3.0
        algorithm: LMS
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: stock-tls
    label: Mbed TLS 4.3.0 key exchange
    operation: tls
    plane: data
    roles:
      - client
      - server
    applies_when: Stock Mbed TLS 4.3.0 uses classical TLS groups. Optional LMS verification checks firmware signatures and does not protect the TLS handshake.
    role_coverage: complete
    role_source_refs:
      - search-key-exchange-1
      - search-key-exchange-2
    claims:
      - role: client
        capability: key_exchange
        status: not-pq
        note: The stock TLS implementation only declares classical elliptic-curve and finite-field groups.
        basis: primary
        since_version: null
        algorithm: Classical ECDHE or FFDHE
        source_refs:
          - search-key-exchange-1
          - search-key-exchange-2
      - role: server
        capability: key_exchange
        status: not-pq
        note: The stock TLS implementation only declares classical elliptic-curve and finite-field groups.
        basis: primary
        since_version: null
        algorithm: Classical ECDHE or FFDHE
        source_refs:
          - search-key-exchange-1
          - search-key-exchange-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies: []
---

Stock Mbed TLS 4.3.0 uses classical TLS key exchange. Optional LMS signatures verify firmware. They do not provide post-quantum TLS certificate authentication.

## Official statements

- [TF-PSA-Crypto 1.3.0 changelog for Mbed TLS 4.3.0](<https://raw.githubusercontent.com/Mbed-TLS/TF-PSA-Crypto/1161f3fc92b07e4d9f88a80ea735891de20308a7/ChangeLog>) · 2026-11-16
- [Mbed TLS 4.1.0 changelog: LMS signatures](<https://raw.githubusercontent.com/Mbed-TLS/mbedtls/mbedtls-4.1.0/ChangeLog>) · 2026-03-31
