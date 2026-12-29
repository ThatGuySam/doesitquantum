---
schema_version: 3
description: Python is a programming language with a general-purpose standard library.
description_source: https://www.python.org/about/
latest_known_version: 3.15.3
latest_known_version_source: https://www.python.org/downloads/
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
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
    - url: "https://raw.githubusercontent.com/python/cpython/v3.10.22/Doc/library/ssl.rst"
      title: "Python 3.10.22 ssl.OPENSSL_VERSION documentation"
      published: null
      accessed: "2026-12-28"
      quote: "The version string of the OpenSSL library loaded by the interpreter"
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
  requires: [api-call]
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: openssl >= 3.5 on the OpenSSL-backed TLS path with a matching certificate and enabled scheme."
  sources:
    - url: "https://raw.githubusercontent.com/python/cpython/v3.10.22/Doc/library/ssl.rst"
      title: "Python 3.10.22 ssl.OPENSSL_VERSION documentation"
      published: null
      accessed: "2026-12-28"
      quote: "The version string of the OpenSSL library loaded by the interpreter"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
    - url: "https://raw.githubusercontent.com/python/cpython/v3.15.3/Doc/library/ssl.rst"
      title: "CPython 3.15.3 SSLContext credential API"
      published: null
      accessed: "2026-12-28"
      quote: "SSLContext.load_cert_chain(certfile, keyfile=None, password=None)\n\n   Load a private key and the corresponding certificate."
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "OpenSSL 3.5.0 TLS signature selection"
      published: null
      accessed: "2026-12-28"
      quote: "Choose an appropriate signature algorithm based on available certificates"
summary: "Read ssl.OPENSSL_VERSION in the exact Python interpreter serving the connection."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: "https://raw.githubusercontent.com/python/cpython/v3.10.22/Doc/library/ssl.rst"
    title: "Python 3.10.22 ssl.OPENSSL_VERSION documentation"
    published: null
    accessed: "2026-12-28"
    quote: "The version string of the OpenSSL library loaded by the interpreter"
    id: key-exchange-1
  - url: https://docs.python.org/3.14/library/ssl.html
    title: ssl — TLS/SSL wrapper for socket objects — Python 3.14.10 documentation
    published: null
    accessed: '2026-12-03'
    quote: This module uses the OpenSSL library.
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/python/cpython/3.14/Modules/_ssl.c
    title: raw.githubusercontent.com/python/cpython/3.14/Modules/_ssl.c
    published: null
    accessed: '2026-12-03'
    quote: ctx = SSL_CTX_new(method);
    id: key-exchange-3
  - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: SSL_CTX_set1_curves - OpenSSL Documentation
    published: null
    accessed: '2026-12-03'
    quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
    id: key-exchange-4
  - url: https://raw.githubusercontent.com/python/cpython/v3.13.15/PCbuild/python.props
    title: raw.githubusercontent.com/python/cpython/v3.13.15/PCbuild/python.props
    published: null
    accessed: '2026-12-03'
    quote: openssl-3.0.21
    id: key-exchange-5
  - url: https://raw.githubusercontent.com/python/cpython/v3.13.16/PCbuild/python.props
    title: raw.githubusercontent.com/python/cpython/v3.13.16/PCbuild/python.props
    published: null
    accessed: '2026-12-03'
    quote: openssl-3.5.9
    id: key-exchange-6
  - url: https://raw.githubusercontent.com/python/cpython/v3.14.5/PCbuild/python.props
    title: raw.githubusercontent.com/python/cpython/v3.14.5/PCbuild/python.props
    published: null
    accessed: '2026-12-03'
    quote: openssl-3.0.20
    id: key-exchange-7
  - url: https://raw.githubusercontent.com/python/cpython/v3.14.6/PCbuild/python.props
    title: raw.githubusercontent.com/python/cpython/v3.14.6/PCbuild/python.props
    published: null
    accessed: '2026-12-03'
    quote: openssl-3.5.7
    id: key-exchange-8
  - url: "https://raw.githubusercontent.com/python/cpython/v3.10.22/Doc/library/ssl.rst"
    title: "Python 3.10.22 ssl.OPENSSL_VERSION documentation"
    published: null
    accessed: "2026-12-28"
    quote: "The version string of the OpenSSL library loaded by the interpreter"
    id: signatures-1
  - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    published: null
    accessed: '2026-12-03'
    quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    id: signatures-2
  - id: openssl-minimum
    url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: OpenSSL supported groups
    quote: Support for ML-KEM was added in OpenSSL 3.5.
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: CPython ssl with OpenSSL 3.5 or later
    operation: tls
    plane: data
    applies_when: CPython ssl linked to OpenSSL 3.5 or later, using its stock TLS groups.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
      - key-exchange-5
      - key-exchange-6
      - key-exchange-7
      - key-exchange-8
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
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
      - role: server
        capability: key_exchange
        status: needs-info
        note: The named OpenSSL version supplies the hybrid group. Confirm the listener and peer group selection.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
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
        applies_when: CPython ssl linked to OpenSSL 3.5 or later, using its stock TLS groups.
        feature: Selected OpenSSL TLS implementation
        source_refs:
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
        selection: selected
        evaluation:
          status: unresolved
          note: The required TLS feature is supplied by OpenSSL on this path. Check the loaded library and group policy.
  - id: pcbuild-3-13-15
    label: CPython 3.13.15 Windows PCbuild TLS
    operation: tls
    plane: data
    applies_when: The Windows PCbuild configuration for CPython 3.13.15 using its pinned OpenSSL 3.0.21.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
      - key-exchange-5
      - key-exchange-6
      - key-exchange-7
      - key-exchange-8
      - signatures-1
      - signatures-2
      - openssl-minimum
    claims:
      - role: client
        capability: key_exchange
        status: not-pq
        note: The Windows PCbuild dependency pin predates built-in OpenSSL ML-KEM.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-2
          - key-exchange-5
          - openssl-minimum
      - role: server
        capability: key_exchange
        status: not-pq
        note: The Windows PCbuild dependency pin predates built-in OpenSSL ML-KEM.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-2
          - key-exchange-5
          - openssl-minimum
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
        applies_when: The Windows PCbuild configuration for CPython 3.13.15 using its pinned OpenSSL 3.0.21.
        feature: Selected OpenSSL TLS implementation
        source_refs:
          - key-exchange-2
          - key-exchange-5
        selection: selected
        evaluation:
          status: blocked
          note: The Windows PCbuild pins OpenSSL 3.0. Use a build linked to OpenSSL 3.5 or newer for the built-in hybrid TLS path.
          bound_version: 3.0.21
          source_refs:
            - key-exchange-2
            - key-exchange-5
            - tool/openssl#mlkem-since
  - id: pcbuild-3-14-5
    label: CPython 3.14.5 Windows PCbuild TLS
    operation: tls
    plane: data
    applies_when: The Windows PCbuild configuration for CPython 3.14.5 using its pinned OpenSSL 3.0.20.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
      - key-exchange-5
      - key-exchange-6
      - key-exchange-7
      - key-exchange-8
      - signatures-1
      - signatures-2
      - openssl-minimum
    claims:
      - role: client
        capability: key_exchange
        status: not-pq
        note: The Windows PCbuild dependency pin predates built-in OpenSSL ML-KEM.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-2
          - key-exchange-7
          - openssl-minimum
      - role: server
        capability: key_exchange
        status: not-pq
        note: The Windows PCbuild dependency pin predates built-in OpenSSL ML-KEM.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-2
          - key-exchange-7
          - openssl-minimum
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
        applies_when: The Windows PCbuild configuration for CPython 3.14.5 using its pinned OpenSSL 3.0.20.
        feature: Selected OpenSSL TLS implementation
        source_refs:
          - key-exchange-2
          - key-exchange-7
        selection: selected
        evaluation:
          status: blocked
          note: The Windows PCbuild pins OpenSSL 3.0. Use a build linked to OpenSSL 3.5 or newer for the built-in hybrid TLS path.
          bound_version: 3.0.20
          source_refs:
            - key-exchange-2
            - key-exchange-7
            - tool/openssl#mlkem-since
dependencies:
  - target: tool/openssl
    constraint: CPython with the optional ssl module and its linked OpenSSL
    basis: declared
    usage: possible
    phase: runtime
    source: https://docs.python.org/3/library/ssl.html
---

Read ssl.OPENSSL_VERSION in the exact Python interpreter serving the connection.
