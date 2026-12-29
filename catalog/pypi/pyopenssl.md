---
schema_version: 3
description: Python wrapper module around the OpenSSL library.
description_source: https://pypi.org/pypi/pyopenssl/json
latest_known_version: 26.5.1
latest_known_version_source: https://pypi.org/pypi/pyopenssl/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/pyopenssl
id: "pyopenssl"
name: "pyopenssl"
kind: "package"
ecosystem: "pypi"
vendor: "pyca"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "The linked OpenSSL 3.5 TLS defaults apply if the application leaves them intact."
  sources:
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/NEWS.md"
      title: "raw.githubusercontent.com · NEWS.md"
      published: null
      accessed: "2026-12-03"
      quote: "The default TLS keyshares have been changed to offer X25519MLKEM768"
signatures:
  status: pq-opt-in
  requires: [api-call]
  since_version: null
  algorithm: ML-DSA
  note: For TLS 1.3 server authentication, configure an ML-DSA certificate and matching key on a pyOpenSSL context backed by a provider with ML-DSA TLS support, such as OpenSSL 3.5 or later. The TLS client must accept ML-DSA and trust the certificate.
  sources:
    - id: search-signatures-1
      url: https://raw.githubusercontent.com/pyca/pyopenssl/26.5.1/src/OpenSSL/SSL.py
      title: pyOpenSSL 26.5.1 certificate loading
      published: null
      accessed: 2026-12-11
      quote: _lib.SSL_CTX_use_certificate_file(
    - id: search-signatures-2
      url: https://raw.githubusercontent.com/pyca/pyopenssl/26.5.1/src/OpenSSL/SSL.py
      title: pyOpenSSL 26.5.1 private key loading
      published: null
      accessed: 2026-12-11
      quote: _lib.SSL_CTX_use_PrivateKey_file(
    - id: search-signatures-3
      url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
      title: OpenSSL 3.5 TLS signature algorithm list
      published: null
      accessed: 2026-12-11
      quote: /* Default sigalg schemes */ static const uint16_t tls12_sigalgs[] = { TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    - url: "https://raw.githubusercontent.com/pyca/pyopenssl/26.5.1/src/OpenSSL/SSL.py"
      title: "pyOpenSSL TLS certificate configuration"
      published: null
      accessed: "2026-12-28"
      quote: "def use_certificate(self, cert: X509 | x509.Certificate) -> None:"
    - url: "https://raw.githubusercontent.com/pyca/pyopenssl/26.5.1/src/OpenSSL/SSL.py"
      title: "pyOpenSSL TLS private key configuration"
      published: null
      accessed: "2026-12-28"
      quote: "def use_privatekey(self, pkey: _PrivateKey | PKey) -> None:"
summary: pyOpenSSL inherits hybrid TLS defaults when linked to OpenSSL 3.5 with default groups. ML-DSA server authentication requires a matching certificate, key and client.
last_verified: 2026-12-11
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/NEWS.md
    title: raw.githubusercontent.com · NEWS.md
    published: null
    accessed: '2026-12-03'
    quote: The default TLS keyshares have been changed to offer X25519MLKEM768
    id: key-exchange-1
  - url: https://www.pyopenssl.org/en/latest/api/ssl.html
    title: www.pyopenssl.org · ssl.html
    published: null
    accessed: '2026-12-03'
    quote: Context
    id: signatures-1
  - id: pyopenssl-endpoints
    url: https://www.pyopenssl.org/en/latest/api/ssl.html
    title: pyOpenSSL SSL contexts
    quote: TLS_SERVER_METHOD
    published: null
    accessed: '2026-12-03'
  - id: registry-2
    url: https://pypi.org/pypi/pyopenssl/26.5.1/json
    title: pyopenssl 26.5.1 registry dependency declaration
    quote: cryptography<52,>=49.0.0
    published: null
    accessed: '2026-12-03'
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/pyca/pyopenssl/26.5.1/src/OpenSSL/SSL.py"
    title: "pyOpenSSL TLS certificate configuration"
    published: null
    accessed: "2026-12-28"
    quote: "def use_certificate(self, cert: X509 | x509.Certificate) -> None:"
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/pyca/pyopenssl/26.5.1/src/OpenSSL/SSL.py"
    title: "pyOpenSSL TLS private key configuration"
    published: null
    accessed: "2026-12-28"
    quote: "def use_privatekey(self, pkey: _PrivateKey | PKey) -> None:"
scopes:
  - id: tls
    label: pyOpenSSL TLS with loaded provider
    operation: tls
    plane: data
    applies_when: OpenSSL 3.5 provides hybrid group defaults. The actual client and server settings depend on the linked library and application context.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - pyopenssl-endpoints
      - registry-2
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: pyOpenSSL exposes this TLS role. The chosen OpenSSL build and context determine group selection.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - pyopenssl-endpoints
      - role: server
        capability: key_exchange
        status: needs-info
        note: pyOpenSSL exposes this TLS role. The chosen OpenSSL build and context determine group selection.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - pyopenssl-endpoints
      - role: server
        capability: signatures
        source_refs:
          - search-signatures-1
          - search-signatures-2
          - search-signatures-3
          - signatures-setup
          - signatures-setup-2
        note: For TLS 1.3 server authentication, configure an ML-DSA certificate and matching key on a pyOpenSSL context backed by a provider with ML-DSA TLS support, such as OpenSSL 3.5 or later. The TLS client must accept ML-DSA and trust the certificate.
        status: pq-opt-in
        basis: primary
        algorithm: ML-DSA
        since_version: null
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: openssl
        target: tool/openssl
        version_constraint: OpenSSL 3.5 or later for built-in ML-KEM
        applies_when: The pyOpenSSL context uses OpenSSL 3.5 with its default TLS groups intact to offer X25519MLKEM768.
        feature: OpenSSL library loaded by the binding
        source_refs:
          - key-exchange-1
          - pyopenssl-endpoints
        selection: selected
        evaluation:
          status: unresolved
          note: Read the loaded library, context groups and peer support.
      - id: requirement-2
        role: client
        capability: key_exchange
        group: cryptography
        target: pypi/cryptography
        version_constraint: cryptography<52,>=49.0.0
        applies_when: The installed cryptography binding connects pyOpenSSL to the native library that supplies its TLS key exchange groups.
        feature: PyCA OpenSSL binding
        source_refs:
          - registry-2
          - pyopenssl-endpoints
        selection: selected
        evaluation:
          status: unresolved
          note: The 26.5.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: pypi/cryptography
    constraint: <52,>=49.0.0
    usage: runtime
    source: https://pypi.org/pypi/pyopenssl/26.5.1/json
    basis: declared
  - target: pypi/pretend
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/pyopenssl/26.5.1/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: '>=3.0.1; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/pyopenssl/26.5.1/json
    basis: declared
    phase: build
  - target: pypi/pytest-rerunfailures
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/pyopenssl/26.5.1/json
    basis: declared
    phase: build
  - target: pypi/sphinx
    constraint: '!=5.2.0,!=5.2.0.post0,!=7.2.5; extra == "docs"'
    usage: possible
    source: https://pypi.org/pypi/pyopenssl/26.5.1/json
    basis: declared
    phase: build
  - target: pypi/sphinx-rtd-theme
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/pyopenssl/26.5.1/json
    basis: declared
    phase: build
  - target: pypi/typing-extensions
    constraint: '>=4.9; python_version < "3.13"'
    usage: possible
    source: https://pypi.org/pypi/pyopenssl/26.5.1/json
    basis: declared
---

pyOpenSSL inherits hybrid TLS defaults when linked to OpenSSL 3.5 with default groups. ML-DSA server authentication requires a matching certificate, key and client.
