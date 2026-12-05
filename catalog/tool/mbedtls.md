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
  note: "LMS verifies assets such as firmware; the original release restricted signature generation to tests."
  sources:
    - url: "https://raw.githubusercontent.com/Mbed-TLS/mbedtls/mbedtls-4.1.0/ChangeLog"
      title: "raw.githubusercontent.com/Mbed-TLS/mbedtls/mbedtls-4.1.0/ChangeLog"
      published: null
      accessed: "2026-12-03"
      quote: "Signature verification is production-ready, but generation is for testing purposes only."
summary: "Distinguish firmware verification from TLS certificate authentication."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "raw.githubusercontent.com/mbed-tls"
statements:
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
        note: LMS verifies assets such as firmware; the original release restricted signature generation to tests.
        basis: primary
        since_version: 3.3.0
        algorithm: LMS
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Distinguish firmware verification from TLS certificate authentication.

## Official statements

- [Mbed TLS 4.1.0 changelog: LMS signatures](<https://raw.githubusercontent.com/Mbed-TLS/mbedtls/mbedtls-4.1.0/ChangeLog>) · 2026-03-31
