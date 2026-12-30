---
schema_version: 3
description: A minimal low-level HTTP client.
description_source: https://pypi.org/pypi/httpcore2/json
latest_known_version: 2.18.4
latest_known_version_source: https://pypi.org/pypi/httpcore2/json
latest_known_version_checked: 2026-12-30
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/httpcore2
id: "httpcore2"
name: "httpcore2"
kind: "package"
ecosystem: "pypi"
vendor: "pydantic"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: HTTPCore2 2.18.4 uses Truststore on Windows and macOS and a Python SSL context elsewhere. When enabled, SSL_CERT_FILE and SSL_CERT_DIR overrides take precedence. The linked OpenSSL build and the HTTPS peer set the key exchange.
  sources:
    - id: search-key-exchange-1
      url: https://raw.githubusercontent.com/pydantic/httpx2/v2.18.4/src/httpcore2/httpcore2/_ssl.py
      title: HTTPCore2 2.18.4 SSL configuration
      published: null
      accessed: 2026-12-30
      quote: ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_CLIENT)
    - id: search-key-exchange-2
      url: https://raw.githubusercontent.com/sethmlarson/truststore/v0.10.5/src/truststore/_api.py
      title: truststore 0.10.5 SSL context
      published: null
      accessed: 2026-12-11
      quote: self._ctx = _original_SSLContext(protocol)
    - id: search-key-exchange-3
      url: https://docs.python.org/3/library/ssl.html
      title: Python ssl module documentation
      published: null
      accessed: 2026-12-11
      quote: This module uses the OpenSSL library.
    - url: https://raw.githubusercontent.com/pydantic/httpx2/v2.18.4/src/httpcore2/httpcore2/_ssl.py
      title: "HTTPCore2 2.18.4 platform selection"
      published: null
      accessed: 2026-12-30
      quote: "if platform.system() in (\"Windows\", \"Darwin\"):  # pragma: no cover\n        return truststore.SSLContext(ssl.PROTOCOL_TLS_CLIENT)"
    - url: https://raw.githubusercontent.com/pydantic/httpx2/v2.18.4/src/httpcore2/httpcore2/_ssl.py
      title: "HTTPCore2 2.18.4 CA file setting"
      published: null
      accessed: 2026-12-30
      quote: "if _trust_env and (cafile := os.environ.get(\"SSL_CERT_FILE\")):"
    - url: https://raw.githubusercontent.com/pydantic/httpx2/v2.18.4/src/httpcore2/httpcore2/_ssl.py
      title: "HTTPCore2 2.18.4 CA directory setting"
      published: null
      accessed: 2026-12-30
      quote: "if _trust_env and (capath := os.environ.get(\"SSL_CERT_DIR\")):"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The default context construction is platform-specific. The TLS provider, native trust backend and the peer certificate are needed before assigning a signature status.
  sources:
    - id: search-signatures-1
      url: https://raw.githubusercontent.com/pydantic/httpx2/v2.18.4/src/httpcore2/httpcore2/_ssl.py
      title: HTTPCore2 2.18.4 SSL configuration
      published: null
      accessed: 2026-12-30
      quote: ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_CLIENT)
    - id: search-signatures-2
      url: https://raw.githubusercontent.com/sethmlarson/truststore/v0.10.5/src/truststore/_api.py
      title: truststore 0.10.5 SSL context
      published: null
      accessed: 2026-12-11
      quote: self._ctx = _original_SSLContext(protocol)
    - id: search-signatures-3
      url: https://docs.python.org/3/library/ssl.html
      title: Python ssl module documentation
      published: null
      accessed: 2026-12-11
      quote: This module uses the OpenSSL library.
summary: HTTPCore2 2.18.4 selects its TLS context by platform. Post-quantum support depends on that provider, its configuration and the peer.
last_verified: "2026-12-30"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/httpcore2/json
    title: PyPI publisher metadata for httpcore2
    published: null
    accessed: 2026-12-03
    quote: A minimal low-level HTTP client.
    id: key-exchange-1
  - url: https://pypi.org/pypi/httpcore2/json
    title: PyPI publisher metadata for httpcore2
    published: null
    accessed: 2026-12-03
    quote: A minimal low-level HTTP client.
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/httpcore2/2.18.4/json
    title: httpcore2 2.18.4 registry dependency declaration
    quote: truststore>=0.10
    published: null
    accessed: 2026-12-30
  - id: trace-provider-4
    url: https://raw.githubusercontent.com/pydantic/httpx2/v2.18.4/src/httpcore2/httpcore2/_ssl.py
    title: HTTP Core 2 system SSL context
    published: null
    accessed: 2026-12-30
    quote: ssl.create_default_context
scopes:
  - id: tls
    label: HTTPCore2 outbound HTTPS
    operation: tls
    plane: data
    applies_when: HTTPCore2 2.18.4 selects its TLS context by platform. Post-quantum support depends on that provider, its configuration and the peer.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        source_refs:
          - search-key-exchange-1
          - search-key-exchange-2
          - search-key-exchange-3
        note: HTTPCore2 2.18.4 uses Truststore on Windows and macOS and a Python SSL context elsewhere. When enabled, SSL_CERT_FILE and SSL_CERT_DIR overrides take precedence. The linked OpenSSL build and the HTTPS peer set the key exchange.
        status: unknown
      - role: client
        capability: signatures
        source_refs:
          - search-signatures-1
          - search-signatures-2
          - search-signatures-3
        note: The default context construction is platform-specific. The TLS provider, native trust backend and the peer certificate are needed before assigning a signature status.
        status: unknown
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: client
        capability: signatures
        group: truststore
        target: pypi/truststore
        version_constraint: truststore>=0.10
        applies_when: Check Python ssl for the effective algorithms.
        feature: System certificate verification context
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 2.18.4 registry record declares this package. Check the installed version and selected configuration for the named operation.
  - id: trace-2
    label: HTTP Core 2 system SSL context
    operation: tls
    plane: data
    applies_when: HTTPS on the upstream HTTP Core 2 Python ssl context branch.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-4
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: runtime/python
        version_constraint: CPython ssl with the linked OpenSSL
        applies_when: HTTPS on the upstream HTTP Core 2 Python ssl context branch.
        feature: HTTP Core 2 system SSL context
        source_refs:
          - trace-provider-4
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: runtime/python
        version_constraint: CPython ssl with the linked OpenSSL
        applies_when: HTTPS on the upstream HTTP Core 2 Python ssl context branch.
        feature: HTTP Core 2 system SSL context
        source_refs:
          - trace-provider-4
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: pypi/anyio
    constraint: <5.0,>=4.5.0; extra == "asyncio"
    usage: possible
    source: https://pypi.org/pypi/httpcore2/2.18.4/json
    basis: declared
  - target: pypi/h11
    constraint: ">=0.16"
    usage: runtime
    source: https://pypi.org/pypi/httpcore2/2.18.4/json
    basis: declared
  - target: pypi/h2
    constraint: <5,>=3; extra == "http2"
    usage: possible
    source: https://pypi.org/pypi/httpcore2/2.18.4/json
    basis: declared
  - target: pypi/socksio
    constraint: ==1.*; extra == "socks"
    usage: possible
    source: https://pypi.org/pypi/httpcore2/2.18.4/json
    basis: declared
  - target: pypi/trio
    constraint: <1.0,>=0.34.0; extra == "trio"
    usage: possible
    source: https://pypi.org/pypi/httpcore2/2.18.4/json
    basis: declared
  - target: pypi/truststore
    constraint: ">=0.10"
    usage: runtime
    source: https://pypi.org/pypi/httpcore2/2.18.4/json
    basis: declared
---

HTTPCore2 2.18.4 selects its TLS context by platform. Post-quantum support depends on that provider, its configuration and the peer.
