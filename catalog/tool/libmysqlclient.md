---
schema_version: 3
description: Oracle MySQL’s libmysqlclient provides TLS through its linked OpenSSL on OpenSSL-based builds.
description_source: https://raw.githubusercontent.com/mysql/mysql-server/mysql-8.4.13.1/libmysql/CMakeLists.txt
latest_known_version: 26.10.0.1
latest_known_version_source: https://raw.githubusercontent.com/mysql/mysql-server/mysql-26.10.0.1/MYSQL_VERSION
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: Oracle MySQL’s libmysqlclient provides TLS through its linked OpenSSL on OpenSSL-based builds.
aliases: []
id: libmysqlclient
name: MySQL native client library
kind: software
ecosystem: tool
vendor: Oracle
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/mysql/mysql-server/mysql-8.4.13.1/libmysql/CMakeLists.txt
      title: MySQL 8.4.13.1 native client build configuration
      published: null
      accessed: 2026-12-20
      quote: LIST(APPEND LIBS_TO_LINK OpenSSL::SSL OpenSSL::Crypto)
signatures:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/mysql/mysql-server/mysql-8.4.13.1/libmysql/CMakeLists.txt
      title: MySQL 8.4.13.1 native client build configuration
      published: null
      accessed: 2026-12-20
      quote: LIST(APPEND LIBS_TO_LINK OpenSSL::SSL OpenSSL::Crypto)
summary: Oracle MySQL’s libmysqlclient provides TLS through its linked OpenSSL on OpenSSL-based builds.
last_verified: 2026-12-20
confidence: primary
dependencies:
  - target: tool/openssl
    basis: declared
    phase: runtime
    usage: possible
    constraint: Oracle MySQL community libmysqlclient compiled with OpenSSL
    source: https://raw.githubusercontent.com/mysql/mysql-server/mysql-8.4.13.1/libmysql/CMakeLists.txt
headline_scope: mysql-client
scopes:
  - id: mysql-client
    label: MySQL native client connections
    operation: tls
    plane: data
    applies_when: An Oracle MySQL 26.10.0.1 libmysqlclient build linked to OpenSSL connects to a database server using certificate-authenticated TLS.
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
        feature: MySQL native client connections
        target: tool/openssl
        version_constraint: OpenSSL linked by Oracle MySQL 26.10.0.1 libmysqlclient
        applies_when: An Oracle MySQL 26.10.0.1 libmysqlclient build linked to OpenSSL connects to a database server using certificate-authenticated TLS.
        source_refs:
          - transport-1
          - transport-2
          - transport-3
        selection: selected
        evaluation:
          status: unresolved
          note: The build links OpenSSL. The deployed library version, server certificate and negotiated parameters remain unknown.
      - id: tls-signatures
        group: transport
        role: client
        capability: signatures
        feature: MySQL native client connections
        target: tool/openssl
        version_constraint: OpenSSL linked by Oracle MySQL 26.10.0.1 libmysqlclient
        applies_when: An Oracle MySQL 26.10.0.1 libmysqlclient build linked to OpenSSL connects to a database server using certificate-authenticated TLS.
        source_refs:
          - transport-1
          - transport-2
          - transport-3
        selection: selected
        evaluation:
          status: unresolved
          note: The build links OpenSSL. The deployed library version, server certificate and negotiated parameters remain unknown.
scope_sources:
  - id: transport-1
    title: MySQL 26.10.0.1 native client link libraries
    url: https://raw.githubusercontent.com/mysql/mysql-server/mysql-26.10.0.1/libmysql/CMakeLists.txt
    published: null
    accessed: 2026-12-29
    quote: LIST(APPEND LIBS_TO_LINK OpenSSL::SSL OpenSSL::Crypto)
  - id: transport-2
    title: MySQL 26.10.0.1 client connection
    url: https://raw.githubusercontent.com/mysql/mysql-server/mysql-26.10.0.1/sql-common/client.cc
    published: null
    accessed: 2026-12-29
    quote: |-
      MYSQL_TRACE(SSL_CONNECT, mysql, ());
          if (sslconnect(ssl_fd, net->vio, (long)(mysql->options.connect_timeout),
                         ssl_session, &ssl_error, nullptr,
                         MYSQL_OPTIONS_EXTENSION_PTR(mysql, tls_sni_servername))) {
  - id: transport-3
    title: MySQL 26.10.0.1 client TLS handshake
    url: https://raw.githubusercontent.com/mysql/mysql-server/mysql-26.10.0.1/vio/viossl.cc
    published: null
    accessed: 2026-12-29
    quote: |-
      int const ret = ssl_do(ptr, vio, timeout, session, SSL_connect,
                               ssl_errno_holder, ssl, sni_servername);
---

Oracle MySQL’s libmysqlclient provides TLS through its linked OpenSSL on OpenSSL-based builds.
