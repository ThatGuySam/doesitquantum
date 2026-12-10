---
schema_version: 3
description: The next generation HTTP client.
description_source: https://pypi.org/pypi/httpx2/json
latest_known_version: 2.18.1
latest_known_version_source: https://pypi.org/pypi/httpx2/json
latest_known_version_checked: 2026-12-09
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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from httpcore2 and Python ssl."
  sources:
    - url: "https://pypi.org/pypi/httpx2/json"
      title: "PyPI publisher metadata for httpx2"
      published: null
      accessed: "2026-12-03"
      quote: "The next generation HTTP client."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from httpcore2 and Python ssl."
  sources:
    - url: "https://pypi.org/pypi/httpx2/json"
      title: "PyPI publisher metadata for httpx2"
      published: null
      accessed: "2026-12-03"
      quote: "The next generation HTTP client."
summary: "Check httpcore2 and Python ssl for the effective algorithms."
last_verified: "2026-12-06"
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
    url: https://pypi.org/pypi/httpx2/2.18.0/json
    title: httpx2 2.18.0 registry dependency declaration
    quote: httpcore2==2.18.0
    published: null
    accessed: 2026-12-06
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
    applies_when: Check httpcore2 and Python ssl for the effective algorithms.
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
        status: unknown
        note: Inherits from httpcore2 and Python ssl.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: httpcore2
        target: pypi/httpcore2
        version_constraint: httpcore2==2.18.0; sys_platform != "emscripten"
        applies_when: Check httpcore2 and Python ssl for the effective algorithms.
        feature: HTTP transport on non-Emscripten platforms
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 2.18.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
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
    usage: runtime
    source: https://pypi.org/pypi/httpx2/2.18.1/json
    basis: declared
  - target: pypi/backports-zstd
    constraint: '>=1.0.0; python_version <= "3.13" and extra == "zstd"'
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.1/json
    basis: declared
  - target: pypi/brotli
    constraint: '>=1.2.0; platform_python_implementation == "CPython" and extra == "brotli"'
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.1/json
    basis: declared
  - target: pypi/brotlicffi
    constraint: '>=1.2.0.2; platform_python_implementation != "CPython" and extra == "brotli"'
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.1/json
    basis: declared
  - target: pypi/click
    constraint: '>=8.4.2; extra == "cli"'
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.1/json
    basis: declared
  - target: pypi/h2
    constraint: <5,>=3; extra == "http2"
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.1/json
    basis: declared
  - target: pypi/httpcore2
    constraint: ==2.18.1; sys_platform != "emscripten"
    usage: runtime
    source: https://pypi.org/pypi/httpx2/2.18.1/json
    basis: declared
  - target: pypi/httpx2-jsfetch
    constraint: ; sys_platform == "emscripten" and python_version >= "3.12"
    usage: runtime
    source: https://pypi.org/pypi/httpx2/2.18.1/json
    basis: declared
  - target: pypi/idna
    constraint: ">=3.18"
    usage: runtime
    source: https://pypi.org/pypi/httpx2/2.18.1/json
    basis: declared
  - target: pypi/pygments
    constraint: ==2.*; extra == "cli"
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.1/json
    basis: declared
  - target: pypi/rich
    constraint: <16,>=10; extra == "cli"
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.1/json
    basis: declared
  - target: pypi/socksio
    constraint: ==1.*; extra == "socks"
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.1/json
    basis: declared
  - target: pypi/truststore
    constraint: '>=0.10; sys_platform != "emscripten"'
    usage: runtime
    source: https://pypi.org/pypi/httpx2/2.18.1/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: '>=4.5.0; python_version < "3.13"'
    usage: runtime
    source: https://pypi.org/pypi/httpx2/2.18.1/json
    basis: declared
  - target: pypi/wsproto
    constraint: '>=1.2; extra == "ws"'
    usage: possible
    source: https://pypi.org/pypi/httpx2/2.18.1/json
    basis: declared
---

Check httpcore2 and Python ssl for the effective algorithms.
