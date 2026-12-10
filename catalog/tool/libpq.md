---
schema_version: 3
description: PostgreSQL libpq uses OpenSSL for TLS when built with TLS support.
description_source: https://www.postgresql.org/docs/18/libpq-ssl.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: PostgreSQL libpq uses OpenSSL for TLS when built with TLS support.
aliases: []
id: libpq
name: libpq database client library
kind: software
ecosystem: tool
vendor: PostgreSQL Global Development Group
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://www.postgresql.org/docs/18/libpq-ssl.html
      title: libpq database client library upstream source
      published: null
      accessed: 2026-12-10
      quote: libpq reads the system-wide OpenSSL configuration file.
signatures:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://www.postgresql.org/docs/18/libpq-ssl.html
      title: libpq database client library upstream source
      published: null
      accessed: 2026-12-10
      quote: libpq reads the system-wide OpenSSL configuration file.
summary: PostgreSQL libpq uses OpenSSL for TLS when built with TLS support.
last_verified: 2026-12-10
confidence: primary
dependencies:
  - target: tool/openssl
    basis: declared
    phase: runtime
    usage: possible
    constraint: OpenSSL linked by the installed libpq build, for connections that negotiate TLS
    source: https://www.postgresql.org/docs/18/libpq-ssl.html
---

PostgreSQL libpq uses OpenSSL for TLS when built with TLS support.
