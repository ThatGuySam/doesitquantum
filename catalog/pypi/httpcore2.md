---
schema_version: 3
description: A minimal low-level HTTP client.
description_source: https://pypi.org/pypi/httpcore2/json
latest_known_version: 2.18.1
latest_known_version_source: https://pypi.org/pypi/httpcore2/json
latest_known_version_checked: 2026-12-09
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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Python ssl."
  sources:
    - url: "https://pypi.org/pypi/httpcore2/json"
      title: "PyPI publisher metadata for httpcore2"
      published: null
      accessed: "2026-12-03"
      quote: "A minimal low-level HTTP client."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Python ssl."
  sources:
    - url: "https://pypi.org/pypi/httpcore2/json"
      title: "PyPI publisher metadata for httpcore2"
      published: null
      accessed: "2026-12-03"
      quote: "A minimal low-level HTTP client."
summary: "Check Python ssl for the effective algorithms."
last_verified: "2026-12-03"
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
    url: https://pypi.org/pypi/httpcore2/2.17.1/json
    title: httpcore2 2.17.1 registry dependency declaration
    quote: truststore>=0.10
    published: null
    accessed: 2026-12-03
  - id: trace-provider-4
    url: https://raw.githubusercontent.com/pydantic/httpx2/main/src/httpcore2/httpcore2/_ssl.py
    title: HTTP Core 2 system SSL context
    published: null
    accessed: 2026-12-10
    quote: ssl.create_default_context
scopes:
  - id: tls
    label: HTTPCore2 outbound HTTPS
    operation: tls
    plane: data
    applies_when: Check Python ssl for the effective algorithms.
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
        note: Inherits from Python ssl.
        source_refs:
          - key-exchange-1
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
          note: The 2.17.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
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
    source: https://pypi.org/pypi/httpcore2/2.18.1/json
    basis: declared
  - target: pypi/h11
    constraint: ">=0.16"
    usage: runtime
    source: https://pypi.org/pypi/httpcore2/2.18.1/json
    basis: declared
  - target: pypi/h2
    constraint: <5,>=3; extra == "http2"
    usage: possible
    source: https://pypi.org/pypi/httpcore2/2.18.1/json
    basis: declared
  - target: pypi/socksio
    constraint: ==1.*; extra == "socks"
    usage: possible
    source: https://pypi.org/pypi/httpcore2/2.18.1/json
    basis: declared
  - target: pypi/trio
    constraint: <1.0,>=0.34.0; extra == "trio"
    usage: possible
    source: https://pypi.org/pypi/httpcore2/2.18.1/json
    basis: declared
  - target: pypi/truststore
    constraint: ">=0.10"
    usage: runtime
    source: https://pypi.org/pypi/httpcore2/2.18.1/json
    basis: declared
---

Check Python ssl for the effective algorithms.
