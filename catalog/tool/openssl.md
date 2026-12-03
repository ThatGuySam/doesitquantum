---
schema_version: 1
id: "openssl"
name: "OpenSSL"
kind: "software"
ecosystem: "tool"
vendor: "OpenSSL Project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "3.5.0"
  algorithm: "X25519MLKEM768"
  note: "Built-in hybrid TLS starts in 3.5; 1.1.1, 3.0 and 3.2 predate it, while 3.6, 4.0 and 4.1 retain it."
  sources:
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares."
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Support for ML-KEM was added in OpenSSL 3.5."
    - url: "https://docs.openssl.org/3.2/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Currently supported groups for TLSv1.3 are P-256, P-384, P-521, X25519, X448"
    - url: "https://docs.openssl.org/4.0/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The DEFAULT list selects X25519MLKEM768"
    - url: "https://docs.openssl.org/4.1/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The DEFAULT list selects X25519MLKEM768"
signatures:
  status: "pq-opt-in"
  since_version: "3.5.0"
  algorithm: "ML-DSA, SLH-DSA"
  note: "3.5 adds explicit signing with PQ keys, including ML-DSA for TLS authentication."
  sources:
    - url: "https://openssl-library.org/post/2025-04-08-openssl-35-final-release/"
      title: "OpenSSL 3.5 Final Release - Live | OpenSSL Library"
      published: "2025-04-08"
      accessed: "2026-12-03"
      quote: "Support for PQC algorithms (ML-KEM, ML-DSA and SLH-DSA)"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
summary: "Check the active providers and group list when an application links to OpenSSL."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "docs.openssl.org"
statements:
  - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
    title: "SSL_CTX_set1_curves - OpenSSL Documentation"
    publisher: "OpenSSL Project"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Support for ML-KEM was added in OpenSSL 3.5."
  - url: "https://docs.openssl.org/4.0/man3/SSL_CTX_set1_curves/"
    title: "SSL_CTX_set1_curves - OpenSSL Documentation"
    publisher: "OpenSSL Project"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares."
---

Check the active providers and group list when an application links to OpenSSL.

## Official statements

- [SSL&#95;CTX&#95;set1&#95;curves - OpenSSL Documentation](<https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/>) · read 2026-12-03
- [SSL&#95;CTX&#95;set1&#95;curves - OpenSSL Documentation](<https://docs.openssl.org/4.0/man3/SSL_CTX_set1_curves/>) · read 2026-12-03
