---
schema_version: 3
description: PostgreSQL libpq uses OpenSSL for TLS when built with TLS support.
description_source: https://www.postgresql.org/docs/19/libpq-ssl.html
latest_known_version: "19.0"
latest_known_version_source: https://www.postgresql.org/support/versioning/
latest_known_version_checked: 2026-12-11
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
    - url: https://www.postgresql.org/docs/19/libpq-ssl.html
      title: "PostgreSQL 19 libpq TLS documentation"
      published: null
      accessed: "2026-12-21"
      quote: "libpq reads the system-wide OpenSSL configuration file."
signatures:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://www.postgresql.org/docs/19/libpq-ssl.html
      title: PostgreSQL 19 libpq TLS documentation
      published: null
      accessed: 2026-12-21
      quote: libpq reads the system-wide OpenSSL configuration file.
summary: PostgreSQL libpq uses OpenSSL for TLS when built with TLS support.
last_verified: 2026-12-21
confidence: primary
dependencies:
  - target: tool/openssl
    basis: declared
    phase: runtime
    usage: possible
    constraint: OpenSSL linked by the installed libpq build, for connections that negotiate TLS
    source: https://www.postgresql.org/docs/19/libpq-ssl.html
headline_scope: libpq-client
scopes:
  - id: libpq-client
    label: PostgreSQL client connections
    operation: tls
    plane: data
    applies_when: A PostgreSQL 19.0 libpq client opens a certificate-authenticated TLS connection using an OpenSSL build.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - transport-1
      - transport-2
      - transport-3
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: tls-exchange
        group: transport
        role: client
        capability: key_exchange
        feature: PostgreSQL client connections
        target: tool/openssl
        version_constraint: OpenSSL linked by TLS-enabled PostgreSQL 19.0 libpq
        applies_when: A PostgreSQL 19.0 libpq client opens a certificate-authenticated TLS connection using an OpenSSL build.
        source_refs:
          - transport-1
          - transport-2
          - transport-3
        selection: selected
        evaluation:
          status: unresolved
          note: The installed OpenSSL release, client settings and server certificate vary across libpq distributions.
      - id: tls-signatures
        group: transport
        role: client
        capability: signatures
        feature: PostgreSQL client connections
        target: tool/openssl
        version_constraint: OpenSSL linked by TLS-enabled PostgreSQL 19.0 libpq
        applies_when: A PostgreSQL 19.0 libpq client opens a certificate-authenticated TLS connection using an OpenSSL build.
        source_refs:
          - transport-1
          - transport-2
          - transport-3
        selection: selected
        evaluation:
          status: unresolved
          note: The installed OpenSSL release, client settings and server certificate vary across libpq distributions.
scope_sources:
  - id: transport-1
    title: PostgreSQL 19.0 TLS build configuration
    url: https://raw.githubusercontent.com/postgres/postgres/REL_19_0/configure.ac
    published: null
    accessed: 2026-12-29
    quote: "# There is currently only one supported SSL/TLS library: OpenSSL."
  - id: transport-2
    title: PostgreSQL 19.0 libpq TLS client entry point
    url: https://raw.githubusercontent.com/postgres/postgres/REL_19_0/src/interfaces/libpq/fe-secure.c
    published: null
    accessed: 2026-12-29
    quote: "pqsecure_open_client(PGconn *conn)\n{\n#ifdef USE_SSL\n\treturn pgtls_open_client(conn);"
  - id: transport-3
    title: PostgreSQL 19.0 OpenSSL client handshake
    url: https://raw.githubusercontent.com/postgres/postgres/REL_19_0/src/interfaces/libpq/fe-secure-openssl.c
    published: null
    accessed: 2026-12-29
    quote: r = SSL_connect(conn->ssl);
---

PostgreSQL libpq uses OpenSSL for TLS when built with TLS support.
