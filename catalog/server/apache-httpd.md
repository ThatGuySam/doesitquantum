---
schema_version: 3
description: Apache HTTP Server serves websites and applications over HTTP.
description_source: https://httpd.apache.org/
latest_known_version: 2.4.72
latest_known_version_source: https://httpd.apache.org/download.cgi
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "apache-httpd"
name: "Apache HTTP Server"
kind: "server"
ecosystem: "server"
vendor: "Apache Software Foundation"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl >= 3.5; mod_ssl uses the library group policy unless the server config selects other groups."
  sources:
    - url: "https://raw.githubusercontent.com/apache/httpd/2.4.x/docs/manual/mod/mod_ssl.xml"
      title: "raw.githubusercontent.com/apache/httpd/2.4.x/docs/manual/mod/mod_ssl.xml"
      published: null
      accessed: "2026-12-03"
      quote: "to provide the cryptography engine."
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares."
    - url: "https://raw.githubusercontent.com/apache/httpd/2.4.x/modules/ssl/ssl_engine_init.c"
      title: "raw.githubusercontent.com/apache/httpd/2.4.x/modules/ssl/ssl_engine_init.c"
      published: null
      accessed: "2026-12-03"
      quote: "otherwise, enable auto curve selection"
signatures:
  status: "pq-opt-in"
  requires: [setting]
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: openssl >= 3.5 on the OpenSSL-backed TLS path with a matching certificate and enabled scheme."
  sources:
    - url: "https://raw.githubusercontent.com/apache/httpd/2.4.x/docs/manual/mod/mod_ssl.xml"
      title: "raw.githubusercontent.com/apache/httpd/2.4.x/docs/manual/mod/mod_ssl.xml"
      published: null
      accessed: "2026-12-03"
      quote: "to provide the cryptography engine."
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
    - url: "https://raw.githubusercontent.com/apache/httpd/2.4.72/docs/manual/mod/mod_ssl.xml"
      title: "Apache HTTP Server 2.4.72 SSLCertificateFile directive"
      published: null
      accessed: "2026-12-28"
      quote: "The directive can be used multiple times (referencing different filenames) to support multiple algorithms for server authentication"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "OpenSSL 3.5.0 TLS signature selection"
      published: null
      accessed: "2026-12-28"
      quote: "Choose an appropriate signature algorithm based on available certificates"
summary: "Check the OpenSSL linked to mod_ssl and any SSLOpenSSLConfCmd overrides."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/apache/httpd/2.4.x/docs/manual/mod/mod_ssl.xml
    title: raw.githubusercontent.com/apache/httpd/2.4.x/docs/manual/mod/mod_ssl.xml
    published: null
    accessed: '2026-12-03'
    quote: to provide the cryptography engine.
    id: key-exchange-1
  - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: SSL_CTX_set1_curves - OpenSSL Documentation
    published: null
    accessed: '2026-12-03'
    quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/apache/httpd/2.4.x/modules/ssl/ssl_engine_init.c
    title: raw.githubusercontent.com/apache/httpd/2.4.x/modules/ssl/ssl_engine_init.c
    published: null
    accessed: '2026-12-03'
    quote: otherwise, enable auto curve selection
    id: key-exchange-3
  - url: https://raw.githubusercontent.com/apache/httpd/2.4.x/docs/manual/mod/mod_ssl.xml
    title: raw.githubusercontent.com/apache/httpd/2.4.x/docs/manual/mod/mod_ssl.xml
    published: null
    accessed: '2026-12-03'
    quote: to provide the cryptography engine.
    id: signatures-1
  - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    published: null
    accessed: '2026-12-03'
    quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    id: signatures-2
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/apache/httpd/2.4.72/docs/manual/mod/mod_ssl.xml"
    title: "Apache HTTP Server 2.4.72 SSLCertificateFile directive"
    published: null
    accessed: "2026-12-28"
    quote: "The directive can be used multiple times (referencing different filenames) to support multiple algorithms for server authentication"
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
    title: "OpenSSL 3.5.0 TLS signature selection"
    published: null
    accessed: "2026-12-28"
    quote: "Choose an appropriate signature algorithm based on available certificates"
scopes:
  - id: tls
    label: mod_ssl HTTPS listener
    operation: tls
    plane: data
    applies_when: An Apache mod_ssl listener linked to OpenSSL 3.5 or later, using its group policy and a compatible peer.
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
        note: 'inherits from: openssl >= 3.5; mod_ssl uses the library group policy unless the server config selects other groups.'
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
        version_constraint: OpenSSL 3.5 or later
        applies_when: An Apache mod_ssl listener linked to OpenSSL 3.5 or later, using its group policy and a compatible peer.
        feature: TLS group implementation
        source_refs:
          - key-exchange-1
          - key-exchange-2
        selection: selected
        evaluation:
          status: unresolved
          note: mod_ssl uses OpenSSL for the operation. Confirm the version and any SSLOpenSSLConfCmd changes.
---

Check the OpenSSL linked to mod_ssl and any SSLOpenSSLConfCmd overrides.
