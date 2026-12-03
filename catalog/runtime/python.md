---
schema_version: 1
id: "python"
name: "Python ssl (CPython)"
kind: "runtime"
ecosystem: "runtime"
vendor: "Python Software Foundation"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl >= 3.5 across Python 3.10–3.14, including the Windows PCbuild dependency from 3.13.16 and 3.14.6."
  sources:
    - url: "https://docs.python.org/3.10/library/ssl.html"
      title: "ssl — TLS/SSL wrapper for socket objects — Python 3.10.22 documentation"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSL library"
    - url: "https://docs.python.org/3.14/library/ssl.html"
      title: "ssl — TLS/SSL wrapper for socket objects — Python 3.14.10 documentation"
      published: null
      accessed: "2026-12-03"
      quote: "This module uses the OpenSSL library."
    - url: "https://raw.githubusercontent.com/python/cpython/3.14/Modules/_ssl.c"
      title: "raw.githubusercontent.com/python/cpython/3.14/Modules/_ssl.c"
      published: null
      accessed: "2026-12-03"
      quote: "ctx = SSL_CTX_new(method);"
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares."
    - url: "https://raw.githubusercontent.com/python/cpython/v3.13.15/PCbuild/python.props"
      title: "raw.githubusercontent.com/python/cpython/v3.13.15/PCbuild/python.props"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-3.0.21"
    - url: "https://raw.githubusercontent.com/python/cpython/v3.13.16/PCbuild/python.props"
      title: "raw.githubusercontent.com/python/cpython/v3.13.16/PCbuild/python.props"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-3.5.9"
    - url: "https://raw.githubusercontent.com/python/cpython/v3.14.5/PCbuild/python.props"
      title: "raw.githubusercontent.com/python/cpython/v3.14.5/PCbuild/python.props"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-3.0.20"
    - url: "https://raw.githubusercontent.com/python/cpython/v3.14.6/PCbuild/python.props"
      title: "raw.githubusercontent.com/python/cpython/v3.14.6/PCbuild/python.props"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-3.5.7"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: openssl >= 3.5 on the OpenSSL-backed TLS path with a matching certificate and enabled scheme."
  sources:
    - url: "https://docs.python.org/3.10/library/ssl.html"
      title: "ssl — TLS/SSL wrapper for socket objects — Python 3.10.22 documentation"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSL library"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
summary: "Read ssl.OPENSSL_VERSION in the exact Python interpreter serving the connection."
last_verified: "2026-12-03"
confidence: "primary"
---

Read ssl.OPENSSL_VERSION in the exact Python interpreter serving the connection.
