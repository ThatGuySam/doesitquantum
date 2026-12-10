---
schema_version: 3
description: The official Python library for the openai API.
description_source: https://pypi.org/pypi/openai/json
latest_known_version: 3.66.0
latest_known_version_source: https://pypi.org/pypi/openai/json
latest_known_version_checked: 2026-12-09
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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from httpx and Python ssl."
  sources:
    - url: "https://pypi.org/pypi/openai/json"
      title: "PyPI publisher metadata for openai"
      published: null
      accessed: "2026-12-03"
      quote: "The official Python library for the openai API"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from httpx and Python ssl."
  sources:
    - url: "https://pypi.org/pypi/openai/json"
      title: "PyPI publisher metadata for openai"
      published: null
      accessed: "2026-12-03"
      quote: "The official Python library for the openai API"
summary: "Check httpx and Python ssl for the effective algorithms."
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
        status: unknown
        note: Inherits from httpx and Python ssl.
        source_refs:
          - key-exchange-1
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

Check httpx and Python ssl for the effective algorithms.
