---
schema_version: 3
description: PHP is a scripting language used to build server-side applications.
description_source: https://www.php.net/releases/8.6/en.php
latest_known_version: 8.6.0
latest_known_version_source: https://www.php.net/releases/index.php?json&version=8
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "php"
name: "PHP OpenSSL streams"
kind: "runtime"
ecosystem: "runtime"
vendor: "PHP Project"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl >= 3.5 for compatible PHP 8.1–8.x builds; PHP 8.0 documents an OpenSSL upper bound below 3.0."
  sources:
    - url: "https://raw.githubusercontent.com/php/doc-en/176b4d9995f9448d66d521fb18f9c11ab83361ed/reference/openssl/setup.xml"
      title: "PHP manual source for OpenSSL requirements"
      published: null
      accessed: "2026-12-28"
      quote: "OpenSSL 4.0 is supported as of PHP 8.2.31, 8.3.31, 8.4.22, and 8.5.7"
    - url: "https://raw.githubusercontent.com/php/php-src/PHP-8.4/ext/openssl/xp_ssl.c"
      title: "raw.githubusercontent.com/php/php-src/PHP-8.4/ext/openssl/xp_ssl.c"
      published: null
      accessed: "2026-12-03"
      quote: "SSL_CTX_set_ecdh_auto(ctx, 1);"
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares."
    - url: "https://www.php.net/manual/en/openssl.requirements.php"
      title: "PHP: Requirements - Manual"
      published: null
      accessed: "2026-12-03"
      quote: "PHP 7.1-8.0 requires OpenSSL >= 1.0.1, < 3.0."
signatures:
  status: "pq-opt-in"
  requires: [setting]
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: openssl >= 3.5 on the OpenSSL-backed TLS path with a matching certificate and enabled scheme."
  sources:
    - url: "https://raw.githubusercontent.com/php/doc-en/176b4d9995f9448d66d521fb18f9c11ab83361ed/reference/openssl/setup.xml"
      title: "PHP manual source for OpenSSL requirements"
      published: null
      accessed: "2026-12-28"
      quote: "OpenSSL 4.0 is supported as of PHP 8.2.31, 8.3.31, 8.4.22, and 8.5.7"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
    - url: "https://raw.githubusercontent.com/php/doc-en/176b4d9995f9448d66d521fb18f9c11ab83361ed/language/context/ssl.xml"
      title: "PHP SSL stream context local certificate and key"
      published: null
      accessed: "2026-12-28"
      quote: "Path to local private key file on filesystem in case of separate\n      files for certificate (<literal>local_cert</literal>) and private key."
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "OpenSSL 3.5.0 TLS signature selection"
      published: null
      accessed: "2026-12-28"
      quote: "Choose an appropriate signature algorithm based on available certificates"
summary: "Check the OpenSSL library reported by the PHP installation serving the application."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "www.php.net"
statements:
  - url: "https://www.php.net/releases/8.6/en.php"
    title: "PHP 8.6 release announcement"
    published: "2026-11-19"
    accessed: "2026-12-03"
    quote: "The Sodium extension adds post-quantum key encapsulation (X-Wing and ML-KEM-768), IP address encryption, and the SHAKE and TurboSHAKE extendable-output functions."
    publisher: "PHP"
    kind: "release-notes"
headline_scope: tls
scope_sources:
  - url: "https://raw.githubusercontent.com/php/doc-en/176b4d9995f9448d66d521fb18f9c11ab83361ed/reference/openssl/setup.xml"
    title: "PHP manual source for OpenSSL requirements"
    published: null
    accessed: "2026-12-28"
    quote: "OpenSSL 4.0 is supported as of PHP 8.2.31, 8.3.31, 8.4.22, and 8.5.7"
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/php/php-src/PHP-8.4/ext/openssl/xp_ssl.c
    title: raw.githubusercontent.com/php/php-src/PHP-8.4/ext/openssl/xp_ssl.c
    published: null
    accessed: '2026-12-03'
    quote: SSL_CTX_set_ecdh_auto(ctx, 1);
    id: key-exchange-2
  - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: SSL_CTX_set1_curves - OpenSSL Documentation
    published: null
    accessed: '2026-12-03'
    quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
    id: key-exchange-3
  - url: https://www.php.net/manual/en/openssl.requirements.php
    title: 'PHP: Requirements - Manual'
    published: null
    accessed: '2026-12-03'
    quote: PHP 7.1-8.0 requires OpenSSL >= 1.0.1, < 3.0.
    id: key-exchange-4
  - url: "https://raw.githubusercontent.com/php/doc-en/176b4d9995f9448d66d521fb18f9c11ab83361ed/reference/openssl/setup.xml"
    title: "PHP manual source for OpenSSL requirements"
    published: null
    accessed: "2026-12-28"
    quote: "OpenSSL 4.0 is supported as of PHP 8.2.31, 8.3.31, 8.4.22, and 8.5.7"
    id: signatures-1
  - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    published: null
    accessed: '2026-12-03'
    quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    id: signatures-2
scopes:
  - id: tls
    label: PHP streams using OpenSSL TLS
    operation: tls
    plane: data
    applies_when: PHP with the OpenSSL extension linked to OpenSSL 3.5 or later, using its stock group list.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
      - signatures-1
      - signatures-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: A client using the stated build gets the default OpenSSL hybrid key share.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
      - role: server
        capability: key_exchange
        status: needs-info
        note: The named OpenSSL version supplies the hybrid group. Confirm the listener and peer group selection.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: openssl
        target: tool/openssl
        version_constraint: OpenSSL 3.5 or later
        applies_when: PHP with the OpenSSL extension linked to OpenSSL 3.5 or later, using its stock group list.
        feature: Selected OpenSSL TLS implementation
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
        selection: selected
        evaluation:
          status: unresolved
          note: The required TLS feature is supplied by OpenSSL on this path. Check the loaded library and group policy.
---

Check the OpenSSL library reported by the PHP installation serving the application.

## Official statements

- [PHP 8.6 release announcement](<https://www.php.net/releases/8.6/en.php>) · 2026-11-19
