---
schema_version: 3
description: Mbed TLS provides cryptography and TLS libraries for embedded software.
description_source: https://github.com/Mbed-TLS/mbedtls
latest_known_version: mbedtls-4.3.0
latest_known_version_source: https://api.github.com/repos/Mbed-TLS/mbedtls/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "A shipping stock TLS hybrid group was not established from the release changelog."
  sources: []
signatures:
  status: "pq-opt-in"
  since_version: "3.3.0"
  algorithm: "LMS"
  note: "LMS verifies assets such as firmware. TF-PSA-Crypto 1.3.0 in Mbed TLS 4.3.0 documents experimental ML-DSA-87 in the driver layer. Its release notes say applications cannot access ML-DSA."
  sources:
    - url: "https://raw.githubusercontent.com/Mbed-TLS/mbedtls/mbedtls-4.1.0/ChangeLog"
      title: "raw.githubusercontent.com/Mbed-TLS/mbedtls/mbedtls-4.1.0/ChangeLog"
      published: null
      accessed: "2026-12-03"
      quote: "Signature verification is production-ready, but generation is for testing purposes only."
summary: "Distinguish firmware verification from TLS certificate authentication."
last_verified: "2026-12-09"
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
headline_scope: code-signing
scope_sources:
  - url: https://raw.githubusercontent.com/Mbed-TLS/mbedtls/mbedtls-4.1.0/ChangeLog
    title: raw.githubusercontent.com/Mbed-TLS/mbedtls/mbedtls-4.1.0/ChangeLog
    published: null
    accessed: '2026-12-03'
    quote: Signature verification is production-ready, but generation is for testing purposes only.
    id: signatures-1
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
dependencies: []
---

Distinguish firmware verification from TLS certificate authentication.

## Official statements

- [TF-PSA-Crypto 1.3.0 changelog for Mbed TLS 4.3.0](<https://raw.githubusercontent.com/Mbed-TLS/TF-PSA-Crypto/1161f3fc92b07e4d9f88a80ea735891de20308a7/ChangeLog>) · 2026-11-16
- [Mbed TLS 4.1.0 changelog: LMS signatures](<https://raw.githubusercontent.com/Mbed-TLS/mbedtls/mbedtls-4.1.0/ChangeLog>) · 2026-03-31
