---
schema_version: 1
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
summary: "For SMTP, inspect inbound and outbound STARTTLS separately."
last_verified: "2026-12-03"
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
---

For SMTP, inspect inbound and outbound STARTTLS separately.

## Official statements

- [Postfix legacy releases 3.9.2, 3.8.8, 3.7.13, 3.6.17](<https://www.postfix.org/announcements/postfix-3.9.2.html>) · read 2026-12-03
