---
schema_version: 3
description: Fast mysql driver.
description_source: https://registry.npmjs.org/mysql2/latest
latest_known_version: 3.26.6
latest_known_version_source: https://registry.npmjs.org/mysql2/latest
latest_known_version_checked: 2026-12-13
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: npm/mysql2
id: "mysql2"
name: mysql2 (npm)
kind: "package"
ecosystem: "npm"
vendor: "sidorares"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: pq-opt-in
  since_version: null
  algorithm: X25519MLKEM768
  note: Set the MySQL2 ssl option, run on official Node.js 22.20 or an equivalent OpenSSL 3.5+ build, and connect to a MySQL TLS 1.3 endpoint that offers X25519MLKEM768.
  sources:
    - id: search-20261210-key-exchange-1
      url: https://raw.githubusercontent.com/sidorares/node-mysql2/v3.26.5/lib/base/connection.js
      title: raw.githubusercontent.com · base/connection.js
      published: null
      accessed: 2026-12-11
      quote: const secureSocket = Tls.connect(
    - id: search-20261210-key-exchange-2
      url: https://sidorares.github.io/node-mysql2/docs/documentation/ssl
      title: sidorares.github.io · documentation/ssl
      published: null
      accessed: 2026-12-11
      quote: To enable SSL without manually providing certificates
    - id: search-20261210-key-exchange-3
      url: https://nodejs.org/en/blog/release/v22.20.0
      title: nodejs.org · release/v22.20.0
      published: null
      accessed: 2026-12-11
      quote: Node.js now bundles OpenSSL 3.5.2.
    - id: search-20261210-key-exchange-4
      url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/NEWS.md
      title: raw.githubusercontent.com · openssl-3.5.0/NEWS.md
      published: null
      accessed: 2026-12-11
      quote: The default TLS keyshares have been changed to offer X25519MLKEM768
  requires:
    - setting
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The ssl path hands the socket to Node TLS and checks server certificates. The MySQL endpoint's SSL provider, TLS signature configuration and usable chain remain deployment-specific.
  sources:
    - id: search-20261210-signatures-1
      url: https://raw.githubusercontent.com/sidorares/node-mysql2/v3.26.5/lib/base/connection.js
      title: raw.githubusercontent.com · base/connection.js
      published: null
      accessed: 2026-12-11
      quote: const secureSocket = Tls.connect(
    - id: search-20261210-signatures-2
      url: https://sidorares.github.io/node-mysql2/docs/documentation/ssl
      title: sidorares.github.io · documentation/ssl
      published: null
      accessed: 2026-12-11
      quote: the server sends its certificate chain and the client verifies it
summary: MySQL2 can negotiate hybrid key exchange with the ssl option, a compatible server and a Node build using OpenSSL 3.5+.
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://registry.npmjs.org/mysql2/latest
    title: npm publisher metadata for mysql2
    published: null
    accessed: '2026-12-03'
    quote: fast mysql driver. Implements core protocol, prepared statements, ssl and compression in native JS
    id: key-exchange-1
  - url: https://registry.npmjs.org/mysql2/latest
    title: npm publisher metadata for mysql2
    published: null
    accessed: '2026-12-03'
    quote: fast mysql driver. Implements core protocol, prepared statements, ssl and compression in native JS
    id: signatures-1
  - id: provider-evidence
    url: https://raw.githubusercontent.com/sidorares/node-mysql2/master/lib/base/connection.js
    title: MySQL2 TLS socket
    published: null
    accessed: '2026-12-03'
    quote: const secureSocket = Tls.connect(
scopes:
  - id: tls
    label: Database client TLS
    operation: tls
    plane: data
    applies_when: MySQL2 can negotiate hybrid key exchange with the ssl option, a compatible server and a Node build using OpenSSL 3.5+.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Set the MySQL2 ssl option, run on official Node.js 22.20 or an equivalent OpenSSL 3.5+ build, and connect to a MySQL TLS 1.3 endpoint that offers X25519MLKEM768.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - search-20261210-key-exchange-1
          - search-20261210-key-exchange-2
          - search-20261210-key-exchange-3
          - search-20261210-key-exchange-4
      - role: client
        capability: signatures
        status: unknown
        note: The ssl path hands the socket to Node TLS and checks server certificates. The MySQL endpoint's SSL provider, TLS signature configuration and usable chain remain deployment-specific.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-20261210-signatures-1
          - search-20261210-signatures-2
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: requirement-1
        target: runtime/nodejs
        version_constraint: Installed provider and application settings
        applies_when: Check Node.js tls for the effective algorithms.
        feature: TLS group implementation
        source_refs:
          - provider-evidence
        selection: selected
        evaluation:
          status: unresolved
          note: The MySQL2 TLS path uses Node TLS. Its version and the connection’s SSL options determine the group.
dependencies:
  - target: npm/@types/node
    constraint: ">= 8"
    usage: possible
    source: https://registry.npmjs.org/mysql2/3.26.6
    basis: declared
  - target: npm/aws-ssl-profiles
    constraint: ^1.1.2
    usage: runtime
    source: https://registry.npmjs.org/mysql2/3.26.6
    basis: declared
  - target: npm/generate-function
    constraint: ^2.3.1
    usage: runtime
    source: https://registry.npmjs.org/mysql2/3.26.6
    basis: declared
  - target: npm/iconv-lite
    constraint: ^0.7.3
    usage: runtime
    source: https://registry.npmjs.org/mysql2/3.26.6
    basis: declared
  - target: npm/long
    constraint: ^5.3.2
    usage: runtime
    source: https://registry.npmjs.org/mysql2/3.26.6
    basis: declared
  - target: npm/lru.min
    constraint: ^1.1.5
    usage: runtime
    source: https://registry.npmjs.org/mysql2/3.26.6
    basis: declared
  - target: npm/sql-escaper
    constraint: ^1.10.0
    usage: runtime
    source: https://registry.npmjs.org/mysql2/3.26.6
    basis: declared
---

MySQL2 can negotiate hybrid key exchange with the ssl option, a compatible server and a Node build using OpenSSL 3.5+.
