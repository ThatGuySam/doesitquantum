---
schema_version: 3
description: Async client for aws services using botocore and aiohttp.
description_source: https://pypi.org/pypi/aiobotocore/json
latest_known_version: 3.10.0
latest_known_version_source: https://pypi.org/pypi/aiobotocore/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/aiobotocore
id: "aiobotocore"
name: "aiobotocore"
kind: "package"
ecosystem: "pypi"
vendor: "aio-libs"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from aiohttp and Python ssl."
  sources:
    - url: "https://pypi.org/pypi/aiobotocore/json"
      title: "PyPI publisher metadata for aiobotocore"
      published: null
      accessed: "2026-12-03"
      quote: "Async client for aws services using botocore and aiohttp"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from aiohttp and Python ssl."
  sources:
    - url: "https://pypi.org/pypi/aiobotocore/json"
      title: "PyPI publisher metadata for aiobotocore"
      published: null
      accessed: "2026-12-03"
      quote: "Async client for aws services using botocore and aiohttp"
summary: "Check aiohttp and Python ssl for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/aiobotocore/json
    title: PyPI publisher metadata for aiobotocore
    published: null
    accessed: '2026-12-03'
    quote: Async client for aws services using botocore and aiohttp
    id: key-exchange-1
  - url: https://pypi.org/pypi/aiobotocore/json
    title: PyPI publisher metadata for aiobotocore
    published: null
    accessed: '2026-12-03'
    quote: Async client for aws services using botocore and aiohttp
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/aiobotocore/3.10.0/json
    title: aiobotocore 3.10.0 registry dependency declaration
    quote: aiohttp<4.0.0,>=3.14.0
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: aiobotocore default HTTP session
    operation: tls
    plane: data
    applies_when: Check aiohttp and Python ssl for the effective algorithms.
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
        note: Inherits from aiohttp and Python ssl.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: aiohttp
        target: pypi/aiohttp
        version_constraint: aiohttp<4.0.0,>=3.14.0
        applies_when: Check aiohttp and Python ssl for the effective algorithms.
        feature: Default asynchronous HTTP transport
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 3.10.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Check aiohttp and Python ssl for the effective algorithms.
