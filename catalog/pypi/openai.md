---
schema_version: 3
description: The official Python library for the openai API.
description_source: https://pypi.org/pypi/openai/json
latest_known_version: 3.68.0
latest_known_version_source: https://pypi.org/pypi/openai/json
latest_known_version_checked: 2026-12-13
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/openai
id: "openai"
name: "openai"
kind: "package"
ecosystem: "pypi"
vendor: "openai"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The 3.66.0 SDK delegates default sync and async HTTPS to HTTPX2. HTTPX2 uses an HTTPCore2 SSL context. A fixed Python/OpenSSL build and the API endpoint's group policy are needed to determine key exchange.
  sources:
    - id: search-key-exchange-1
      url: https://raw.githubusercontent.com/openai/openai-python/v3.66.0/httpx2.md
      title: OpenAI Python 3.66.0 HTTPX2 migration guide
      published: null
      accessed: 2026-12-11
      quote: The OpenAI Python SDK now uses [HTTPX2](https://httpx2.pydantic.dev/) for its synchronous and asynchronous HTTP clients.
    - id: search-key-exchange-2
      url: https://raw.githubusercontent.com/pydantic/httpx2/v2.18.1/src/httpx2/httpx2/_config.py
      title: HTTPX2 2.18.1 SSL configuration
      published: null
      accessed: 2026-12-11
      quote: "if verify is True: ctx = httpcore2.default_ssl_context(_trust_env=trust_env)"
    - id: search-key-exchange-3
      url: https://raw.githubusercontent.com/pydantic/httpx2/v2.18.1/src/httpcore2/httpcore2/_ssl.py
      title: HTTPCore2 2.18.1 SSL configuration
      published: null
      accessed: 2026-12-11
      quote: ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_CLIENT)
    - id: search-key-exchange-4
      url: https://docs.python.org/3/library/ssl.html
      title: Python ssl module documentation
      published: null
      accessed: 2026-12-11
      quote: This module uses the OpenSSL library.
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The 3.66.0 SDK uses HTTPX2 for default HTTPS. Certificate trust comes from the OS by default. The deployed peer credentials and the verifying Python/OpenSSL build are needed to determine the TLS signature algorithm.
  sources:
    - id: search-signatures-1
      url: https://raw.githubusercontent.com/openai/openai-python/v3.66.0/httpx2.md
      title: OpenAI Python 3.66.0 HTTPX2 migration guide
      published: null
      accessed: 2026-12-11
      quote: The OpenAI Python SDK now uses [HTTPX2](https://httpx2.pydantic.dev/) for its synchronous and asynchronous HTTP clients.
    - id: search-signatures-2
      url: https://raw.githubusercontent.com/pydantic/httpx2/v2.18.1/src/httpx2/httpx2/_config.py
      title: HTTPX2 2.18.1 SSL configuration
      published: null
      accessed: 2026-12-11
      quote: "if verify is True: ctx = httpcore2.default_ssl_context(_trust_env=trust_env)"
    - id: search-signatures-3
      url: https://raw.githubusercontent.com/pydantic/httpx2/v2.18.1/src/httpcore2/httpcore2/_ssl.py
      title: HTTPCore2 2.18.1 SSL configuration
      published: null
      accessed: 2026-12-11
      quote: ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_CLIENT)
    - id: search-signatures-4
      url: https://docs.python.org/3/library/ssl.html
      title: Python ssl module documentation
      published: null
      accessed: 2026-12-11
      quote: This module uses the OpenSSL library.
summary: The OpenAI Python SDK uses HTTPX2 by default. TLS algorithms depend on the Python/OpenSSL runtime and the API endpoint.
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/openai/json
    title: PyPI publisher metadata for openai
    published: null
    accessed: 2026-12-03
    quote: The official Python library for the openai API
    id: key-exchange-1
  - url: https://pypi.org/pypi/openai/json
    title: PyPI publisher metadata for openai
    published: null
    accessed: 2026-12-03
    quote: The official Python library for the openai API
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/openai/3.63.0/json
    title: openai 3.63.0 registry dependency declaration
    quote: httpx2<3,>=2.12.0
    published: null
    accessed: 2026-12-03
  - id: trace-provider-4
    url: https://raw.githubusercontent.com/openai/openai-python/main/README.md
    title: OpenAI Python HTTP clients
    published: null
    accessed: 2026-12-10
    quote: HTTPX2 is the default HTTP client.
scopes:
  - id: tls
    label: OpenAI Python SDK HTTPX2 transport
    operation: tls
    plane: data
    applies_when: The declared HTTPX2 transport for the cataloged SDK release. An optional transport can change the result.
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
        note: The 3.66.0 SDK delegates default sync and async HTTPS to HTTPX2. HTTPX2 uses an HTTPCore2 SSL context. A fixed Python/OpenSSL build and the API endpoint's group policy are needed to determine key exchange.
        status: unknown
      - role: client
        capability: signatures
        source_refs:
          - search-signatures-1
          - search-signatures-2
          - search-signatures-3
          - search-signatures-4
        note: The 3.66.0 SDK uses HTTPX2 for default HTTPS. Certificate trust comes from the OS by default. The deployed peer credentials and the verifying Python/OpenSSL build are needed to determine the TLS signature algorithm.
        status: unknown
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: httpx2
        target: pypi/httpx2
        version_constraint: httpx2<3,>=2.12.0
        applies_when: The declared HTTPX2 transport for the cataloged SDK release. An optional transport can change the result.
        feature: SDK HTTPS request transport
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 3.63.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
  - id: trace-2
    label: OpenAI Python HTTP clients
    operation: tls
    plane: data
    applies_when: HTTPS using the upstream SDK’s default synchronous or asynchronous HTTP client.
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
        target: pypi/httpx2
        version_constraint: HTTPX2 selected by the SDK
        applies_when: HTTPS using the upstream SDK’s default synchronous or asynchronous HTTP client.
        feature: OpenAI Python HTTP clients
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
        target: pypi/httpx2
        version_constraint: HTTPX2 selected by the SDK
        applies_when: HTTPS using the upstream SDK’s default synchronous or asynchronous HTTP client.
        feature: OpenAI Python HTTP clients
        source_refs:
          - trace-provider-4
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: pypi/aiohttp
    constraint: '>=3.14.4; extra == "aiohttp"'
    usage: possible
    source: https://pypi.org/pypi/openai/3.66.0/json
    basis: declared
  - target: pypi/anyio
    constraint: <5,>=4.10.0
    usage: runtime
    source: https://pypi.org/pypi/openai/3.66.0/json
    basis: declared
  - target: pypi/botocore
    constraint: <2,>=1.40.0; extra == "bedrock"
    usage: possible
    source: https://pypi.org/pypi/openai/3.66.0/json
    basis: declared
  - target: pypi/google-auth
    constraint: '[requests]<3,>=2.36; extra == "vertex"'
    usage: possible
    source: https://pypi.org/pypi/openai/3.66.0/json
    basis: declared
  - target: pypi/httpx2
    constraint: <3,>=2.12.0
    usage: runtime
    source: https://pypi.org/pypi/openai/3.66.0/json
    basis: declared
  - target: pypi/jiter
    constraint: <1,>=0.16.0
    usage: runtime
    source: https://pypi.org/pypi/openai/3.66.0/json
    basis: declared
  - target: pypi/multidict
    constraint: '>=6.9.1; extra == "aiohttp"'
    usage: possible
    source: https://pypi.org/pypi/openai/3.66.0/json
    basis: declared
  - target: pypi/numpy
    constraint: '>=1; extra == "datalib"'
    usage: possible
    source: https://pypi.org/pypi/openai/3.66.0/json
    basis: declared
  - target: pypi/numpy
    constraint: '>=2.0.2; extra == "voice-helpers"'
    usage: possible
    source: https://pypi.org/pypi/openai/3.66.0/json
    basis: declared
  - target: pypi/pandas
    constraint: '>=1.2.3; extra == "datalib"'
    usage: possible
    source: https://pypi.org/pypi/openai/3.66.0/json
    basis: declared
  - target: pypi/pydantic
    constraint: "!=2.0.*,!=2.1.*,!=2.2.*,!=2.3.*,<3,>=1.10.13"
    usage: runtime
    source: https://pypi.org/pypi/openai/3.66.0/json
    basis: declared
  - target: pypi/sniffio
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/openai/3.66.0/json
    basis: declared
  - target: pypi/sounddevice
    constraint: '>=0.5.1; extra == "voice-helpers"'
    usage: possible
    source: https://pypi.org/pypi/openai/3.66.0/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: <5,>=4.14
    usage: runtime
    source: https://pypi.org/pypi/openai/3.66.0/json
    basis: declared
  - target: pypi/urllib3
    constraint: <3,>=2.7.0; extra == "bedrock"
    usage: possible
    source: https://pypi.org/pypi/openai/3.66.0/json
    basis: declared
  - target: pypi/websockets
    constraint: <18,>=13; extra == "realtime"
    usage: possible
    source: https://pypi.org/pypi/openai/3.66.0/json
    basis: declared
  - target: pypi/yarl
    constraint: '>=1.25.1; extra == "aiohttp"'
    usage: possible
    source: https://pypi.org/pypi/openai/3.66.0/json
    basis: declared
---

The OpenAI Python SDK uses HTTPX2 by default. TLS algorithms depend on the Python/OpenSSL runtime and the API endpoint.
