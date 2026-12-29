---
schema_version: 3
description: Postfix is a mail transfer agent that routes and delivers email.
description_source: https://www.postfix.org/
latest_known_version: 3.11.8
latest_known_version_source: https://www.postfix.org/announcements/postfix-3.11.8.html
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "postfix"
name: "Postfix"
kind: "server"
ecosystem: "server"
vendor: "Postfix Project"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "3.11"
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl >= 3.5; stock 3.11 offers hybrid but the SMTP client waits for a server request before sending its hybrid share."
  sources:
    - url: "https://www.postfix.org/postconf.5.html"
      title: "Postfix Configuration Parameters"
      published: null
      accessed: "2026-12-03"
      quote: "it just delays generation of the hybrid post-quantum X25519MLKEM768 key-share until it is explicitly requested by the server."
    - url: "https://www.postfix.org/announcements/postfix-3.9.2.html"
      title: "Postfix legacy releases 3.9.2, 3.8.8, 3.7.13, 3.6.17"
      published: null
      accessed: "2026-12-03"
      quote: "Support for OpenSSL 3.5 post-quantum cryptography."
    - url: "https://www.postfix.org/announcements/postfix-3.11.0.html"
      title: "Postfix stable release 3.11.0"
      published: null
      accessed: "2026-12-03"
      quote: "change the tls_eecdh_auto_curves default value"
signatures:
  status: "pq-opt-in"
  requires: [setting]
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: openssl >= 3.5 on the OpenSSL-backed TLS path with a matching certificate and enabled scheme."
  sources:
    - url: "https://www.postfix.org/postconf.5.html"
      title: "Postfix Configuration Parameters"
      published: null
      accessed: "2026-12-03"
      quote: "it just delays generation of the hybrid post-quantum X25519MLKEM768 key-share until it is explicitly requested by the server."
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
    - url: "https://raw.githubusercontent.com/vdukhovni/postfix/v3.11.8/postfix/proto/postconf.proto"
      title: "Postfix 3.11.8 outbound SMTP trust settings"
      published: null
      accessed: "2026-12-28"
      quote: "If you also want to verify remote SMTP server certificates issued by\nthese CAs, you can add the CA certificates to the smtp_tls_CAfile"
    - url: "https://raw.githubusercontent.com/vdukhovni/postfix/v3.11.8/postfix/proto/postconf.proto"
      title: "Postfix 3.11.8 outbound client certificate chain setting"
      published: null
      accessed: "2026-12-28"
      quote: "%PARAM smtp_tls_chain_files\n\n<p> List of one or more PEM files, each holding one or more private keys\ndirectly followed by a corresponding certificate chain."
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "OpenSSL 3.5.0 TLS signature selection"
      published: null
      accessed: "2026-12-28"
      quote: "Choose an appropriate signature algorithm based on available certificates"
summary: Postfix 3.11 with OpenSSL 3.5+ offers hybrid SMTP TLS. Its client sends the hybrid share only when requested. ML-DSA needs certificates and setup. Check inbound and outbound STARTTLS independently.
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "www.postfix.org"
statements:
  - url: "https://www.postfix.org/announcements/postfix-3.9.2.html"
    title: "Postfix legacy releases 3.9.2, 3.8.8, 3.7.13, 3.6.17"
    publisher: "Postfix Project"
    published: null
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "Forward compatibility: Support for OpenSSL 3.5 post-quantum cryptography."
headline_scope: smtp-client
scope_sources:
  - url: https://www.postfix.org/postconf.5.html
    title: Postfix Configuration Parameters
    published: null
    accessed: '2026-12-03'
    quote: it just delays generation of the hybrid post-quantum X25519MLKEM768 key-share until it is explicitly requested by the server.
    id: key-exchange-1
  - url: https://www.postfix.org/announcements/postfix-3.9.2.html
    title: Postfix legacy releases 3.9.2, 3.8.8, 3.7.13, 3.6.17
    published: null
    accessed: '2026-12-03'
    quote: Support for OpenSSL 3.5 post-quantum cryptography.
    id: key-exchange-2
  - url: https://www.postfix.org/announcements/postfix-3.11.0.html
    title: Postfix stable release 3.11.0
    published: null
    accessed: '2026-12-03'
    quote: change the tls_eecdh_auto_curves default value
    id: key-exchange-3
  - url: https://www.postfix.org/postconf.5.html
    title: Postfix Configuration Parameters
    published: null
    accessed: '2026-12-03'
    quote: it just delays generation of the hybrid post-quantum X25519MLKEM768 key-share until it is explicitly requested by the server.
    id: signatures-1
  - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    published: null
    accessed: '2026-12-03'
    quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    id: signatures-2
scopes:
  - id: smtp-client
    label: Postfix outbound SMTP STARTTLS
    operation: tls
    plane: data
    applies_when: Postfix 3.11 using OpenSSL 3.5 or later for SMTP with TLS 1.3.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-1
      - signatures-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: In the published default the hybrid group is available, but the client waits for the server to request its key share.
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
        applies_when: Postfix 3.11 using OpenSSL 3.5 or later for SMTP with TLS 1.3.
        feature: TLS group implementation
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
        selection: selected
        evaluation:
          status: unresolved
          note: The selected OpenSSL provider supplies the available TLS groups.
  - id: smtp-server
    label: Postfix inbound SMTP STARTTLS
    operation: tls
    plane: data
    applies_when: Postfix 3.11 using OpenSSL 3.5 or later for SMTP with TLS 1.3.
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
        status: needs-info
        note: The OpenSSL feature and outbound behavior are documented. Check the inbound server’s effective group list.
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
        role: server
        capability: key_exchange
        group: openssl
        target: tool/openssl
        version_constraint: OpenSSL 3.5 or later
        applies_when: Postfix 3.11 using OpenSSL 3.5 or later for SMTP with TLS 1.3.
        feature: TLS group implementation
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
        selection: selected
        evaluation:
          status: unresolved
          note: The selected OpenSSL provider supplies the available TLS groups.
---

Postfix 3.11 with OpenSSL 3.5+ offers hybrid SMTP TLS. Its client sends the hybrid share only when requested. ML-DSA needs certificates and setup. Check inbound and outbound STARTTLS independently.

## Official statements

- [Postfix legacy releases 3.9.2, 3.8.8, 3.7.13, 3.6.17](<https://www.postfix.org/announcements/postfix-3.9.2.html>) · read 2026-12-03
