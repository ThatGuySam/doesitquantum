---
schema_version: 3
description: The next generation HTTP client.
description_source: https://pypi.org/pypi/httpx2/json
latest_known_version: 2.18.0
latest_known_version_source: https://pypi.org/pypi/httpx2/json
latest_known_version_checked: 2026-12-04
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
    accessed: '2026-12-03'
    quote: The next generation HTTP client.
    id: key-exchange-1
  - url: https://pypi.org/pypi/httpx2/json
    title: PyPI publisher metadata for httpx2
    published: null
    accessed: '2026-12-03'
    quote: The next generation HTTP client.
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/httpx2/2.18.0/json
    title: httpx2 2.18.0 registry dependency declaration
    quote: httpcore2==2.18.0
    published: null
    accessed: '2026-12-06'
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
---

Check httpcore2 and Python ssl for the effective algorithms.
