---
schema_version: 3
description: The next generation HTTP client.
description_source: https://pypi.org/pypi/httpx2/json
latest_known_version: 2.18.4
latest_known_version_source: https://pypi.org/pypi/httpx2/json
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/httpx2
id: "httpx2"
name: "httpx2"
kind: "package"
ecosystem: "pypi"
vendor: "pydantic"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: "With verification enabled, HTTPX2 2.18.1 takes its default context from HTTPCore2, which uses Truststore on Windows and macOS unless it honors an SSL_CERT_FILE or SSL_CERT_DIR override. Key exchange depends on the TLS provider and peer."
  sources:
    - id: platform-selection
      url: https://raw.githubusercontent.com/pydantic/httpx2/v2.18.1/src/httpcore2/httpcore2/_ssl.py
      title: HTTPX2 platform selection in HTTPCore2 2.18.1
      published: null
      accessed: 2026-12-22
      quote: "if platform.system() in (\"Windows\", \"Darwin\"):"
    - id: search-key-exchange-1
      url: https://raw.githubusercontent.com/pydantic/httpx2/v2.18.1/src/httpx2/httpx2/_config.py
      title: HTTPX2 2.18.1 SSL configuration
      published: null
      accessed: 2026-12-11
      quote: "if verify is True: ctx = httpcore2.default_ssl_context(_trust_env=trust_env)"
    - id: search-key-exchange-2
      url: https://raw.githubusercontent.com/pydantic/httpx2/v2.18.1/src/httpcore2/httpcore2/_ssl.py
      title: HTTPCore2 2.18.1 SSL configuration
      published: null
      accessed: 2026-12-11
      quote: ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_CLIENT)
    - id: search-key-exchange-3
      url: https://raw.githubusercontent.com/sethmlarson/truststore/v0.10.5/src/truststore/_api.py
      title: truststore 0.10.5 SSL context
      published: null
      accessed: 2026-12-11
      quote: self._ctx = _original_SSLContext(protocol)
    - id: search-key-exchange-4
      url: https://docs.python.org/3/library/ssl.html
      title: Python ssl module documentation
      published: null
      accessed: 2026-12-11
      quote: This module uses the OpenSSL library.
    - id: platform-context
      url: https://raw.githubusercontent.com/pydantic/httpx2/v2.18.1/src/httpcore2/httpcore2/_ssl.py
      title: HTTPCore2 Truststore context
      published: null
      accessed: 2026-12-22
      quote: "return truststore.SSLContext(ssl.PROTOCOL_TLS_CLIENT)"
    - id: file-override
      url: https://raw.githubusercontent.com/pydantic/httpx2/v2.18.1/src/httpcore2/httpcore2/_ssl.py
      title: HTTPCore2 certificate file override
      published: null
      accessed: 2026-12-22
      quote: "if _trust_env and (cafile := os.environ.get(\"SSL_CERT_FILE\")):"
    - id: dir-override
      url: https://raw.githubusercontent.com/pydantic/httpx2/v2.18.1/src/httpcore2/httpcore2/_ssl.py
      title: HTTPCore2 certificate directory override
      published: null
      accessed: 2026-12-22
      quote: "if _trust_env and (capath := os.environ.get(\"SSL_CERT_DIR\")):"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The default context comes from HTTPCore2 and uses the configured CA sources or system trust. The TLS provider, peer certificate and signature policy are still needed.
  sources:
    - id: search-signatures-1
      url: https://raw.githubusercontent.com/pydantic/httpx2/v2.18.1/src/httpx2/httpx2/_config.py
      title: HTTPX2 2.18.1 SSL configuration
      published: null
      accessed: 2026-12-11
      quote: "if verify is True: ctx = httpcore2.default_ssl_context(_trust_env=trust_env)"
    - id: search-signatures-2
      url: https://raw.githubusercontent.com/pydantic/httpx2/v2.18.1/src/httpcore2/httpcore2/_ssl.py
      title: HTTPCore2 2.18.1 SSL configuration
      published: null
      accessed: 2026-12-11
      quote: ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_CLIENT)
    - id: search-signatures-3
      url: https://raw.githubusercontent.com/sethmlarson/truststore/v0.10.5/src/truststore/_api.py
      title: truststore 0.10.5 SSL context
      published: null
      accessed: 2026-12-11
      quote: self._ctx = _original_SSLContext(protocol)
    - id: search-signatures-4
      url: https://docs.python.org/3/library/ssl.html
      title: Python ssl module documentation
      published: null
      accessed: 2026-12-11
      quote: This module uses the OpenSSL library.
summary: HTTPX2 2.18.1 obtains its default SSL context from HTTPCore2. Its post-quantum capabilities depend on the platform TLS provider and server.
last_verified: "2026-12-22"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/httpx2/json
    title: PyPI publisher metadata for httpx2
    published: null
    accessed: 2026-12-03
    quote: The next generation HTTP client.
    id: key-exchange-1
  - url: https://pypi.org/pypi/httpx2/json
    title: PyPI publisher metadata for httpx2
    published: null
    accessed: 2026-12-03
    quote: The next generation HTTP client.
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/httpx2/2.18.1/json
    title: httpx2 2.18.1 registry dependency declaration
    quote: httpcore2==2.18.1
    published: null
    accessed: 2026-12-22
  - id: trace-provider-4
    url: https://pypi.org/pypi/httpx2/2.18.1/json
    title: HTTPX2 native HTTP transport
    published: null
    accessed: 2026-12-10
    quote: httpcore2==2.18.1
scopes:
  - id: tls
    label: HTTPX2 outbound HTTPS
    operation: tls
    plane: data
    applies_when: HTTPX2 2.18.1 obtains its default SSL context from HTTPCore2. Its post-quantum capabilities depend on the platform TLS provider and server.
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
          - search-key-exchange-4
          - platform-selection
          - platform-context
          - file-override
          - dir-override
        note: With verification enabled, HTTPX2 2.18.1 takes its default context from HTTPCore2, which uses Truststore on Windows and macOS unless it honors an SSL_CERT_FILE or SSL_CERT_DIR override. Key exchange depends on the TLS provider and peer.
        status: unknown
      - role: client
        capability: signatures
        source_refs:
          - search-signatures-1
          - search-signatures-2
          - search-signatures-3
          - search-signatures-4
        note: The default context comes from HTTPCore2 and uses the configured CA sources or system trust. The TLS provider, peer certificate and signature policy are still needed.
        status: unknown
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: httpcore2
        target: pypi/httpcore2
        version_constraint: httpcore2==2.18.1; sys_platform != "emscripten"
        applies_when: Check httpcore2 and Python ssl for the effective algorithms.
        feature: HTTP transport on non-Emscripten platforms
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 2.18.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
  - id: trace-2
    label: HTTPX2 native HTTP transport
    operation: tls
    plane: data
    applies_when: HTTPS using HTTPX2 2.18.1 default transport outside Emscripten.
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
        target: pypi/httpcore2
        version_constraint: httpcore2==2.18.1
        applies_when: HTTPS using HTTPX2 2.18.1 default transport outside Emscripten.
        feature: HTTPX2 native HTTP transport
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
        target: pypi/httpcore2
        version_constraint: httpcore2==2.18.1
        applies_when: HTTPS using HTTPX2 2.18.1 default transport outside Emscripten.
        feature: HTTPX2 native HTTP transport
        source_refs:
          - trace-provider-4
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: pypi/anyio
    constraint: '>=4.10; sys_platform != "emscripten"'
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.4/json
    basis: declared
  - target: pypi/backports-zstd
    constraint: '>=1.0.0; python_version <= "3.13" and extra == "zstd"'
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.4/json
    basis: declared
  - target: pypi/brotli
    constraint: '>=1.2.0; platform_python_implementation == "CPython" and extra == "brotli"'
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.4/json
    basis: declared
  - target: pypi/brotlicffi
    constraint: '>=1.2.0.2; platform_python_implementation != "CPython" and extra == "brotli"'
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.4/json
    basis: declared
  - target: pypi/click
    constraint: '>=8.4.2; extra == "cli"'
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.4/json
    basis: declared
  - target: pypi/h2
    constraint: <5,>=3; extra == "http2"
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.4/json
    basis: declared
  - target: pypi/httpcore2
    constraint: ==2.18.4; sys_platform != "emscripten"
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.4/json
    basis: declared
  - target: pypi/httpx2-jsfetch
    constraint: ; sys_platform == "emscripten" and python_version >= "3.12"
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.4/json
    basis: declared
  - target: pypi/idna
    constraint: ">=3.18"
    usage: runtime
    source: https://pypi.org/pypi/httpx2/2.18.4/json
    basis: declared
  - target: pypi/pygments
    constraint: ==2.*; extra == "cli"
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.4/json
    basis: declared
  - target: pypi/rich
    constraint: <16,>=10; extra == "cli"
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.4/json
    basis: declared
  - target: pypi/socksio
    constraint: ==1.*; extra == "socks"
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.4/json
    basis: declared
  - target: pypi/truststore
    constraint: '>=0.10; sys_platform != "emscripten"'
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.4/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: '>=4.5.0; python_version < "3.13"'
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.4/json
    basis: declared
  - target: pypi/wsproto
    constraint: '>=1.2; extra == "ws"'
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.4/json
    basis: declared
---

HTTPX2 2.18.1 obtains its default SSL context from HTTPCore2. Its post-quantum capabilities depend on the platform TLS provider and server.
