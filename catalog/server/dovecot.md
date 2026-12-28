---
schema_version: 3
description: Dovecot is a mail server that provides IMAP and POP3 access.
description_source: https://doc.dovecot.org/main/
latest_known_version: 2.4.5
latest_known_version_source: https://dovecot.org/news
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "dovecot"
name: "Dovecot"
kind: "server"
ecosystem: "server"
vendor: "Dovecot Project"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl >= 3.5; the default ssl_curve_list delegates to the SSL library."
  sources:
    - url: "https://doc.dovecot.org/main/core/summaries/settings.html"
      title: "All Settings | Dovecot CE"
      published: null
      accessed: "2026-12-03"
      quote: "ssl_curve_list Default <defaults from the SSL library>"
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
    - url: "https://doc.dovecot.org/main/core/summaries/settings.html"
      title: "All Settings | Dovecot CE"
      published: null
      accessed: "2026-12-03"
      quote: "ssl_curve_list Default <defaults from the SSL library>"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
    - url: "https://raw.githubusercontent.com/dovecot/documentation/262819c0b063c7251c23e2312fe724529d4f92d1/docs/core/config/ssl.md"
      title: "Dovecot TLS certificate settings"
      published: null
      accessed: "2026-12-28"
      quote: "ssl_server_cert_file = /etc/ssl/certs/dovecot.pem"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "OpenSSL 3.5.0 TLS signature selection"
      published: null
      accessed: "2026-12-28"
      quote: "Choose an appropriate signature algorithm based on available certificates"
summary: Dovecot can use hybrid TLS key exchange with OpenSSL 3.5+ and compatible clients when ssl_curve_list retains library defaults. ML-DSA authentication needs matching certificates and setup. Check the loaded library.
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://doc.dovecot.org/main/core/summaries/settings.html
    title: All Settings | Dovecot CE
    published: null
    accessed: '2026-12-03'
    quote: ssl_curve_list Default <defaults from the SSL library>
    id: key-exchange-1
  - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: SSL_CTX_set1_curves - OpenSSL Documentation
    published: null
    accessed: '2026-12-03'
    quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
    id: key-exchange-2
  - url: https://doc.dovecot.org/main/core/summaries/settings.html
    title: All Settings | Dovecot CE
    published: null
    accessed: '2026-12-03'
    quote: ssl_curve_list Default <defaults from the SSL library>
    id: signatures-1
  - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    published: null
    accessed: '2026-12-03'
    quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    id: signatures-2
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/dovecot/documentation/262819c0b063c7251c23e2312fe724529d4f92d1/docs/core/config/ssl.md"
    title: "Dovecot TLS certificate settings"
    published: null
    accessed: "2026-12-28"
    quote: "ssl_server_cert_file = /etc/ssl/certs/dovecot.pem"
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
    title: "OpenSSL 3.5.0 TLS signature selection"
    published: null
    accessed: "2026-12-28"
    quote: "Choose an appropriate signature algorithm based on available certificates"
scopes:
  - id: tls
    label: IMAP and POP TLS listener
    operation: tls
    plane: data
    applies_when: Dovecot using the linked OpenSSL 3.5 or later and its default ssl_curve_list. A compatible client is required.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - signatures-2
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        note: 'inherits from: openssl >= 3.5; the default ssl_curve_list delegates to the SSL library.'
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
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
        applies_when: Dovecot using the linked OpenSSL 3.5 or later and its default ssl_curve_list. A compatible client is required.
        feature: TLS group implementation
        source_refs:
          - key-exchange-1
          - key-exchange-2
        selection: selected
        evaluation:
          status: unresolved
          note: Dovecot delegates groups to the selected SSL library unless overridden.
---

Dovecot can use hybrid TLS key exchange with OpenSSL 3.5+ and compatible clients when ssl_curve_list retains library defaults. ML-DSA authentication needs matching certificates and setup. Check the loaded library.
