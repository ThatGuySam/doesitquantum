---
schema_version: 3
description: The official Python library for the openai API.
description_source: https://pypi.org/pypi/openai/json
latest_known_version: 3.63.0
latest_known_version_source: https://pypi.org/pypi/openai/json
latest_known_version_checked: 2026-12-04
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
    accessed: '2026-12-03'
    quote: The official Python library for the openai API
    id: key-exchange-1
  - url: https://pypi.org/pypi/openai/json
    title: PyPI publisher metadata for openai
    published: null
    accessed: '2026-12-03'
    quote: The official Python library for the openai API
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/openai/3.63.0/json
    title: openai 3.63.0 registry dependency declaration
    quote: httpx2<3,>=2.12.0
    published: null
    accessed: '2026-12-03'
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
---

Check httpx and Python ssl for the effective algorithms.
