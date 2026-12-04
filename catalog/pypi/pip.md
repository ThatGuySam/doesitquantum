---
schema_version: 2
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
summary: "Check vendored requests and Python ssl for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/pip/json
    title: PyPI publisher metadata for pip
    published: null
    accessed: '2026-12-03'
    quote: The PyPA recommended tool for installing Python packages.
    id: key-exchange-1
  - url: https://pypi.org/pypi/pip/json
    title: PyPI publisher metadata for pip
    published: null
    accessed: '2026-12-03'
    quote: The PyPA recommended tool for installing Python packages.
    id: signatures-1
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: Check vendored requests and Python ssl for the effective algorithms.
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
---

Check vendored requests and Python ssl for the effective algorithms.
