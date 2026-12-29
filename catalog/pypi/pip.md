---
schema_version: 3
description: The PyPA recommended tool for installing Python packages.
description_source: https://pypi.org/pypi/pip/json
latest_known_version: "26.3.1"
latest_known_version_source: https://pypi.org/pypi/pip/json
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/pip
id: "pip"
name: "pip"
kind: "package"
ecosystem: "pypi"
vendor: "pypa"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from vendored requests and Python ssl."
  sources:
    - url: "https://pypi.org/pypi/pip/json"
      title: "PyPI publisher metadata for pip"
      published: null
      accessed: "2026-12-03"
      quote: "The PyPA recommended tool for installing Python packages."
    - url: "https://pip.pypa.io/en/stable/news/#v26-3-1"
      title: "pip 26.3.1 release notes"
      published: "2026-12-10"
      accessed: "2026-12-10"
      quote: "26.3.1 (2026-12-10)"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from vendored requests and Python ssl."
  sources:
    - url: "https://pypi.org/pypi/pip/json"
      title: "PyPI publisher metadata for pip"
      published: null
      accessed: "2026-12-03"
      quote: "The PyPA recommended tool for installing Python packages."
summary: "pip uses its bundled Requests library for downloads. For HTTPS, the Python SSL configuration and package server determine the negotiated algorithms."
last_verified: "2026-12-10"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/pip/json
    title: PyPI publisher metadata for pip
    published: null
    accessed: 2026-12-03
    quote: The PyPA recommended tool for installing Python packages.
    id: key-exchange-1
  - url: https://pypi.org/pypi/pip/json
    title: PyPI publisher metadata for pip
    published: null
    accessed: 2026-12-03
    quote: The PyPA recommended tool for installing Python packages.
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/pypa/pip/26.3.1/src/pip/_internal/network/session.py
    title: pip vendored HTTP client
    published: null
    accessed: 2026-12-10
    quote: from pip._vendor import requests
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: pip downloads a package or reads a package index over HTTPS.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from vendored requests and Python ssl.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: pip vendored HTTP client
    operation: tls
    plane: data
    applies_when: HTTPS index and artifact downloads through pip’s vendored requests copy.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: pypi/requests
        version_constraint: requests 2.34.2 vendored by pip 26.3.1
        applies_when: HTTPS index and artifact downloads through pip’s vendored requests copy.
        feature: pip vendored HTTP client
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: pypi/requests
        version_constraint: requests 2.34.2 vendored by pip 26.3.1
        applies_when: HTTPS index and artifact downloads through pip’s vendored requests copy.
        feature: pip vendored HTTP client
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies: []
---

pip uses its bundled Requests library for downloads. For HTTPS, the Python SSL configuration and package server determine the negotiated algorithms.
