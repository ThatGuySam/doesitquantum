---
schema_version: 1
id: "nginx"
name: "nginx"
kind: "server"
ecosystem: "server"
vendor: "NGINX"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl >= 3.5; the default auto setting uses the library group list."
  sources:
    - url: "https://nginx.org/en/docs/http/ngx_http_ssl_module.html"
      title: "Module ngx_http_ssl_module"
      published: null
      accessed: "2026-12-03"
      quote: "a list built into the OpenSSL library"
    - url: "https://blog.nginx.org/blog/pqc-nginx"
      title: "Post-Quantum Cryptography (PQC) support in NGINX – NGINX Community Blog"
      published: null
      accessed: "2026-12-03"
      quote: "NGINX has been compiled with a ≥3.5 version of OpenSSL"
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares."
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: openssl >= 3.5 on the OpenSSL-backed TLS path with a matching certificate and enabled scheme."
  sources:
    - url: "https://nginx.org/en/docs/http/ngx_http_ssl_module.html"
      title: "Module ngx_http_ssl_module"
      published: null
      accessed: "2026-12-03"
      quote: "a list built into the OpenSSL library"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
summary: "Check the nginx build and the ssl_ecdh_curve setting."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "blog.nginx.org"
statements:
  - url: "https://blog.nginx.org/blog/pqc-nginx"
    title: "Post-Quantum Cryptography (PQC) support in NGINX"
    publisher: "NGINX"
    published: "2025-12-03"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "This means that if you want PQC enabled in your open-source NGINX instance, you must ensure that NGINX has been compiled with a ≥3.5 version of OpenSSL."
---

Check the nginx build and the ssl_ecdh_curve setting.

## Official statements

- [Post-Quantum Cryptography &#40;PQC&#41; support in NGINX](<https://blog.nginx.org/blog/pqc-nginx>) · 2025-12-03
