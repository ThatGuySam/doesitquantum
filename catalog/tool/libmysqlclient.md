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
---

Oracle MySQL’s libmysqlclient provides TLS through its linked OpenSSL on OpenSSL-based builds.
