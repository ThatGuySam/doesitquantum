---
schema_version: 3
description: lighttpd is a web server for serving HTTP requests.
description_source: https://www.lighttpd.net/
latest_known_version: 1.4.85
latest_known_version_source: https://www.lighttpd.net/
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "lighttpd"
name: "lighttpd"
kind: "server"
ecosystem: "server"
vendor: "lighttpd Project"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl >= 3.5; conditional on mod_openssl and an unset curve override; other TLS modules have different defaults."
  sources:
    - url: "https://redmine.lighttpd.net/projects/lighttpd/wiki/Docs_SSL"
      title: "Docs SSL - Lighttpd - lighty labs"
      published: null
      accessed: "2026-12-03"
      quote: "mod_openssl mod_mbedtls mod_wolfssl mod_gnutls mod_nss"
    - url: "https://raw.githubusercontent.com/lighttpd/lighttpd1.4/master/src/mod_openssl.c"
      title: "raw.githubusercontent.com/lighttpd/lighttpd1.4/master/src/mod_openssl.c"
      published: null
      accessed: "2026-12-03"
      quote: "if (NULL == ssl_ec_curve || buffer_is_blank(ssl_ec_curve)) return 1;"
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares."
signatures:
  status: "pq-opt-in"
  requires: [setting]
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: openssl >= 3.5 on the OpenSSL-backed TLS path with a matching certificate and enabled scheme."
  sources:
    - url: "https://redmine.lighttpd.net/projects/lighttpd/wiki/Docs_SSL"
      title: "Docs SSL - Lighttpd - lighty labs"
      published: null
      accessed: "2026-12-03"
      quote: "mod_openssl mod_mbedtls mod_wolfssl mod_gnutls mod_nss"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
    - url: "https://raw.githubusercontent.com/lighttpd/lighttpd1.4/lighttpd-1.4.85/src/mod_openssl.c"
      title: "lighttpd 1.4.85 mod_openssl certificate settings"
      published: null
      accessed: "2026-12-28"
      quote: "CONST_STR_LEN(\"ssl.pemfile\")"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "OpenSSL 3.5.0 TLS signature selection"
      published: null
      accessed: "2026-12-28"
      quote: "Choose an appropriate signature algorithm based on available certificates"
summary: "Determine which lighttpd TLS module handles the connection."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://redmine.lighttpd.net/projects/lighttpd/wiki/Docs_SSL
    title: Docs SSL - Lighttpd - lighty labs
    published: null
    accessed: '2026-12-03'
    quote: mod_openssl mod_mbedtls mod_wolfssl mod_gnutls mod_nss
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/lighttpd/lighttpd1.4/master/src/mod_openssl.c
    title: raw.githubusercontent.com/lighttpd/lighttpd1.4/master/src/mod_openssl.c
    published: null
    accessed: '2026-12-03'
    quote: if (NULL == ssl_ec_curve || buffer_is_blank(ssl_ec_curve)) return 1;
    id: key-exchange-2
  - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: SSL_CTX_set1_curves - OpenSSL Documentation
    published: null
    accessed: '2026-12-03'
    quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
    id: key-exchange-3
  - url: https://redmine.lighttpd.net/projects/lighttpd/wiki/Docs_SSL
    title: Docs SSL - Lighttpd - lighty labs
    published: null
    accessed: '2026-12-03'
    quote: mod_openssl mod_mbedtls mod_wolfssl mod_gnutls mod_nss
    id: signatures-1
  - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    published: null
    accessed: '2026-12-03'
    quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    id: signatures-2
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/lighttpd/lighttpd1.4/lighttpd-1.4.85/src/mod_openssl.c"
    title: "lighttpd 1.4.85 mod_openssl certificate settings"
    published: null
    accessed: "2026-12-28"
    quote: "CONST_STR_LEN(\"ssl.pemfile\")"
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
    title: "OpenSSL 3.5.0 TLS signature selection"
    published: null
    accessed: "2026-12-28"
    quote: "Choose an appropriate signature algorithm based on available certificates"
scopes:
  - id: tls
    label: lighttpd mod_openssl HTTPS listener
    operation: tls
    plane: data
    applies_when: lighttpd using mod_openssl with OpenSSL 3.5 or later, no explicit curve override, and a compatible client.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-1
      - signatures-2
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        note: 'inherits from: openssl >= 3.5; conditional on mod_openssl and an unset curve override; other TLS modules have different defaults.'
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
      - role: server
        capability: signatures
        status: pq-opt-in
        note: 'inherits from: openssl >= 3.5 on the OpenSSL-backed TLS path with a matching certificate and enabled scheme.'
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
          - signatures-setup-2
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: server
        capability: key_exchange
        group: openssl
        target: tool/openssl
        version_constraint: OpenSSL 3.5 or later with mod_openssl
        applies_when: lighttpd using mod_openssl with OpenSSL 3.5 or later, no explicit curve override, and a compatible client.
        feature: TLS group implementation
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
        selection: selected
        evaluation:
          status: unresolved
          note: The alternative TLS modules have separate behavior. This scope selects mod_openssl.
---

Determine which lighttpd TLS module handles the connection.
